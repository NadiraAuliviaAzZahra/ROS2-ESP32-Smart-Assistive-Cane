/*
 * ============================================================
 *  SMART ASSISTIVE CANE — Firmware ESP32
 *  Tongkat pintar tunanetra: deteksi rintangan + genangan air
 * ============================================================
 *
 *  Board      : ESP32 DevKit V1 (WROOM-32)
 *  IDE        : Arduino IDE 2.x + ESP32 by Espressif (core 3.x)
 *  Sensor     : HC-SR04 (jarak), Rain Sensor FC-37 (air)
 *  Aktuator   : Buzzer (modul aktif), Motor getar (modul driver)
 *
 *  Keluaran serial (115200 baud), satu JSON per baris, 10 Hz:
 *    {"distance": 25.5, "water_detected": true}
 *
 *  Kontrak data untuk ROS2 (Anggota A):
 *    - distance       : cm, tipe float
 *    - distance <= 0  : data TIDAK VALID (sensor gagal) -> ROS2 -> UNKNOWN
 *    - water_detected : true / false
 *
 *  Peringatan lokal (buzzer + motor getar) berjalan MANDIRI
 *  tanpa koneksi ROS2 / komputer.
 *
 *  Status: rancangan lengkap, BELUM diuji pada hardware fisik.
 * ============================================================
 */

#include <Arduino.h>

// ============================================================
// 1. KONFIGURASI PIN — ESP32 DevKit V1 (WROOM-32, 30-pin)
// ============================================================
// Pin terpilih aman: tidak dipakai strapping boot, tidak input-only,
// dan tidak berfungsi ganda dengan flash.
#define PIN_TRIG        16    // HC-SR04 TRIG  (output)
#define PIN_ECHO        17    // HC-SR04 ECHO  (input, HARUS lewat voltage divider)
#define PIN_WATER_DO    26    // FC-37 DO      (input digital)
#define PIN_WATER_AO    34    // FC-37 AO      (input analog, opsional)
#define PIN_BUZZER      25    // Modul buzzer   (output)
#define PIN_MOTOR       27    // Modul driver motor getar (output)
#define PIN_STATUS_LED   2    // LED onboard (indikator status)

// ============================================================
// 2. PARAMETER PERANGKAT — dapat diubah di sini
// ============================================================
#define SERIAL_BAUD         115200
#define OBSTACLE_DIST_CM    50.0f   // ambang awal (bisa diubah saat runtime: kirim "SET 40")
#define SENSOR_INTERVAL_MS  50      // periode baca sensor (20 Hz)
#define SEND_INTERVAL_MS    100     // periode kirim JSON (10 Hz)
#define ECHO_TIMEOUT_US     30000UL // timeout echo (~5 m), cegah program macet

// Deteksi air: konfirmasi N kali berturut-turut sebelum status berubah
// (debounce sederhana agar tidak berkedip-kedip)
#define WATER_CONFIRM_N     3
// Level DO saat air TERDETEKSI. Default FC-37: LOW saat air terdeteksi.
// Jika modul Anda terbalik (HIGH saat air), ubah menjadi HIGH.
#define WATER_ACTIVE_LEVEL  LOW

// ============================================================
// 3. STATE GLOBAL
// ============================================================
enum DangerLevel { CLEAR, OBSTACLE, WATER, OBSTACLE_AND_WATER };

float     g_distanceCm        = -1.0f;  // -1 = data tidak valid
bool      g_waterActive       = false;  // status air hasil debounce
int       g_waterHighCount    = 0;      // berapa kali berturut-turut aktif
int       g_waterLowCount     = 0;
DangerLevel g_danger          = CLEAR;
float     g_thresholdCm       = OBSTACLE_DIST_CM;

unsigned long g_lastSensorMs  = 0;
unsigned long g_lastSendMs    = 0;
String    g_serialLine        = "";     // buffer perintah serial masuk

// ============================================================
// 4. FUNGSI PEMBACAAN SENSOR
// ============================================================

// Baca jarak HC-SR04. Mengembalikan cm, atau -1.0 jika tidak valid.
float readDistanceCm() {
  // Kirim pulsa trigger 10 mikrodetik
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  // Ukur lamanya pulsa echo. 0 = tidak ada balasan (timeout).
  long duration = pulseIn(PIN_ECHO, HIGH, ECHO_TIMEOUT_US);
  if (duration == 0) return -1.0f;                 // sensor tidak menjawab

  float cm = duration / 58.0f;                     // konversi us -> cm
  if (cm < 2.0f || cm > 400.0f) return -1.0f;      // di luar jangkauan wajar HC-SR04
  return cm;
}

// Baca status air FC-37 dengan debounce.
// Mengembalikan true jika air dikonfirmasi terdeteksi.
bool readWaterDebounced() {
  bool rawActive = (digitalRead(PIN_WATER_DO) == WATER_ACTIVE_LEVEL);

  if (rawActive) {
    g_waterHighCount++;
    g_waterLowCount = 0;
  } else {
    g_waterLowCount++;
    g_waterHighCount = 0;
  }

  if (g_waterHighCount >= WATER_CONFIRM_N) g_waterActive = true;
  if (g_waterLowCount  >= WATER_CONFIRM_N) g_waterActive = false;

  return g_waterActive;
}

// ============================================================
// 5. KLASIFIKASI KONDISI BAHAYA (sama seperti ROS2)
// ============================================================
DangerLevel classify(float distCm, bool water) {
  // Data jarak tidak valid TIDAK boleh dianggap CLEAR.
  // Dalam kasus lokal: hanya status air yang masih bisa dipakai.
  bool obstacle = (distCm > 0.0f) && (distCm <= g_thresholdCm);

  if (obstacle && water) return OBSTACLE_AND_WATER;
  if (water)            return WATER;
  if (obstacle)         return OBSTACLE;
  return CLEAR;
}

// ============================================================
// 6. PERINGATAN LOKAL — buzzer & motor getar
//    Berjalan MANDIRI, tidak butuh ROS2/komputer.
// ============================================================
void updateAlarm() {
  bool motorOn = false;
  bool beepOn  = false;
  unsigned long now = millis();

  switch (g_danger) {
    case CLEAR:
      // senyap
      break;

    case OBSTACLE: {
      // Semakin dekat objek, semakin cepat bunyi.
      // jarak 5 cm  -> period 80 ms  (nyaris berkelanjutan)
      // jarak 50 cm -> period 600 ms (pelan)
      long dist = constrain((long)g_distanceCm, 5L, (long)g_thresholdCm);
      long periodMs = map(dist, 5, (long)g_thresholdCm, 80, 600);
      beepOn = ((now % periodMs) < (periodMs / 4));  // bunyi 25% dari periode
      break;
    }

    case WATER:
      // Motor getar menyala terus + beep panjang berkala
      motorOn = true;
      beepOn  = ((now % 500) < 200);
      break;

    case OBSTACLE_AND_WATER:
      // Kondisi paling bahaya: getar terus + beep cepat
      motorOn = true;
      beepOn  = ((now % 250) < 80);
      break;
  }

  digitalWrite(PIN_MOTOR, motorOn ? HIGH : LOW);
  digitalWrite(PIN_BUZZER, beepOn ? HIGH : LOW);
}

// ============================================================
// 7. KIRIM DATA SERIAL (format sama dengan spesifikasi ROS2)
// ============================================================
void sendSerialData() {
  // Format persis: {"distance": 25.5, "water_detected": true}
  // distance -1.0 berarti data tidak valid (untuk klasifikasi UNKNOWN di ROS2)
  Serial.print("{\"distance\": ");
  Serial.print(g_distanceCm, 1);
  Serial.print(", \"water_detected\": ");
  Serial.print(g_waterActive ? "true" : "false");
  Serial.println("}");
}

// ============================================================
// 8. PERINTAH SERIAL MASUK (dari laptop, opsional)
//    SET <angka>  -> ubah ambang jarak, contoh: "SET 40"
// ============================================================
void handleSerialCommands() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n' || c == '\r') {
      if (g_serialLine.length() > 0) {
        if (g_serialLine.startsWith("SET ")) {
          float v = g_serialLine.substring(4).toFloat();
          if (v >= 10.0f && v <= 300.0f) {
            g_thresholdCm = v;
            Serial.print("# OK threshold = ");
            Serial.println(g_thresholdCm, 1);
          } else {
            Serial.println("# ERR threshold harus 10..300");
          }
        }
        g_serialLine = "";
      }
    } else {
      g_serialLine += c;
      if (g_serialLine.length() > 40) g_serialLine = "";  // proteksi buffer
    }
  }
}

// ============================================================
// 9. SETUP & LOOP
// ============================================================
void setup() {
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  pinMode(PIN_WATER_DO, INPUT);
  pinMode(PIN_WATER_AO, INPUT);   // opsional, belum dipakai di versi ini
  pinMode(PIN_BUZZER, OUTPUT);
  pinMode(PIN_MOTOR, OUTPUT);
  pinMode(PIN_STATUS_LED, OUTPUT);

  digitalWrite(PIN_BUZZER, LOW);
  digitalWrite(PIN_MOTOR, LOW);

  Serial.begin(SERIAL_BAUD);
  delay(200);

  // Sapaan boot (baris ini BUKAN JSON, ROS2 harus mengabaikan baris non-JSON)
  Serial.println("# Smart Assistive Cane ESP32 siap");
  Serial.println("# Format: {\"distance\": cm, \"water_detected\": bool}");
  Serial.println("# Perintah: SET <cm> untuk ubah ambang");
}

void loop() {
  unsigned long now = millis();

  // --- Baca sensor pada interval tetap ---
  if (now - g_lastSensorMs >= SENSOR_INTERVAL_MS) {
    g_lastSensorMs = now;
    g_distanceCm = readDistanceCm();
    readWaterDebounced();
    g_danger = classify(g_distanceCm, g_waterActive);
  }

  // --- Kirim JSON pada interval tetap ---
  if (now - g_lastSendMs >= SEND_INTERVAL_MS) {
    g_lastSendMs = now;
    sendSerialData();
  }

  // --- Peringatan lokal selalu jalan ---
  updateAlarm();

  // --- LED status: solid saat CLEAR, berkedip saat ada bahaya ---
  digitalWrite(PIN_STATUS_LED,
               (g_danger == CLEAR) ? HIGH : ((now % 300) < 150));

  // --- Perintah serial masuk ---
  handleSerialCommands();
}
