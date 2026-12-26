# Konfigurasi Pin ESP32 — Smart Assistive Cane

Board: **ESP32 DevKit V1 (WROOM-32, 30-pin)**

## Tabel koneksi komponen

| Fungsi | Pin ESP32 | Arah | Komponen | Pin komponen | Catatan |
|--------|-----------|------|----------|--------------|---------|
| TRIG | **GPIO16** | Output | HC-SR04 | TRIG | Pulsa trigger 10 µs |
| ECHO | **GPIO17** | Input | HC-SR04 | ECHO | **Harus lewat voltage divider 1 kΩ / 2 kΩ** |
| Water DO | **GPIO26** | Input | FC-37 | DO | VCC = 3,3 V, level DO = 3,3 V (aman) |
| Water AO | **GPIO34** | Input (ADC) | FC-37 | AO | Opsional — input-only, tidak bisa output |
| Buzzer | **GPIO25** | Output | Modul buzzer | IN | Modul aktif: HIGH = bunyi |
| Motor getar | **GPIO27** | Output | Modul driver motor | IN | HIGH = motor menyala |
| Status LED | **GPIO2** | Output | LED onboard | — | LED bawaan DevKit |
| VCC | 3V3 | — | HC-SR04, FC-37, modul driver | VCC | Sensor dibuat senada 3,3 V |
| VCC | 5V | — | Buzzer aktif 5 V (opsional) | VCC | Bila buzzer butuh 5 V |
| GND | GND | — | Semua komponen | GND | GND bersama (common ground) |

## Mengapa pin-pin ini dipilih

| Pin | Alasan |
|-----|--------|
| GPIO16, 17 | Pin bebas, bukan strapping, bukan input-only, tidak dipakai flash. |
| GPIO26 | Pin bebas ber-ADC. Jarak dari strapping pin aman. |
| GPIO34 | **Input-only** (tidak bisa jadi output) — cocok untuk AO. Termasuk ADC1, tidak mengganggu WiFi. |
| GPIO25, 27 | Pin bebas dengan kapasitas drive cukup untuk sinyal modul driver/buzzer. |
| GPIO2 | LED onboard bawaan DevKit — tidak perlu pin ekstra. |
| **Hindari GPIO0, 2, 12, 15** | Strapping pins — kalau salah level saat boot, ESP32 masuk mode salah. GPIO2 hanya dipakai sebagai LED (aman, karena hanya output). |
| **Hindari GPIO34–39** untuk output | Input-only. GPIO34 dipakai hanya untuk AO (input). |
| **Hindari GPIO6–11** | Terhubung ke flash internal — jangan dipakai. |

## Skema rangkaian (ringkas)

```
                         +----------------------+
   +5V (USB/power) ----->| VIN                  |
                         |                      |
   [HC-SR04]            |      ESP32            |
    VCC <--- 5V          |   DevKit V1           |
    GND <--- GND         |                      |
    TRIG<--- GPIO16      |        GPIO17 <---+   |
    ECHO----[1kΩ]----+   |                   |   |
              [2kΩ]      |              +----+   |
               |         |              |        |
              GND        |         (dari divider)|
                         |                      |
   [FC-37]              |        GPIO26 <--- DO  |
    VCC <--- 3V3         |        GPIO34 <--- AO  |
    GND <--- GND         |                      |
                         |        GPIO25 ---> IN (buzzer)
   [Modul driver motor]  |        GPIO27 ---> IN (motor)
    VCC <--- 5V          |        GPIO2  ---> LED onboard
    GND <--- GND         |                      |
    IN  <--- GPIO27      +----------------------+
                         Motor (+)---motor---(-)  (paralel diode flyback bila perlu)
```

## Rincian voltage divider ECHO (wajib)

```
HC-SR04 ECHO (5V) ────[ R1 = 1 kΩ ]────┬──── GPIO17 (ESP32)
                                        │
                                      [ R2 = 2 kΩ ]
                                        │
                                       GND

Vout = 5V × 2k / (1k + 2k) = 3,33 V  ← batas aman GPIO ESP32
```

## Catatan modul driver motor getar

Modul driver (transistor/MOSFET onboard) umumnya punya pin:
`VCC | GND | IN` atau `+ - S`

- **VCC** → 5 V (tegangan motor)
- **GND** → GND bersama
- **IN** → GPIO27 (sinyal 3,3 V dari ESP32)

Jika modul driver membutuhkan tegangan sinyal 5 V, gunakan **transistor
penggerak level (NPN S8050)** antara GPIO27 dan IN, atau pastikan modul
mendukung logika 3,3 V (mayoritas modul driver L298N/DRV8833/mini driver
mendukung input 3,3 V).

## Checklist sebelum menyalakan

- [ ] Voltage divider ECHO terpasang (R1 = 1 kΩ, R2 = 2 kΩ)
- [ ] Semua GND komponen saling terhubung (common ground)
- [ ] Motor getar TERPASANG di modul driver, bukan langsung ke GPIO
- [ ] Tegangan sensor: HC-SR04 = 5 V, FC-37 = 3,3 V
- [ ] Tidak ada sinyal 5 V yang masuk langsung ke GPIO ESP32
- [ ] Kabel micro-USB tersambung sebelum menyalakan IDE

> **Status: rancangan BELUM diuji pada hardware fisik.**
