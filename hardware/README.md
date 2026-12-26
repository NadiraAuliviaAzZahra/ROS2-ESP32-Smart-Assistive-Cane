# Hardware — Smart Assistive Cane (ESP32)

Bagian **hardware & firmware mikrokontroler** dari proyek
**Smart Assistive Cane: Pengembangan Tongkat Pintar sebagai Alat Bantu
Mobilitas Tunanetra Berbasis ESP32 dan ROS2**.

## Isi folder

| File | Keterangan |
|------|-----------|
| `smart_cane.ino` | Source code firmware ESP32 (Arduino IDE) |
| `schematic.png` | Skematik rangkaian (gambar) |
| `schematic.svg` | Skematik rangkaian (vektor, bisa diedit) |
| `pin_configuration.md` | Tabel konfigurasi & alasan pemilihan pin |
| `components.md` | Daftar komponen, perhitungan divider, sumber daya |
| `README.md` | Dokumen ini |

## Status pengujian

- [x] Rancangan lengkap (skematik, pinmap, daftar komponen, firmware)
- [x] Firmware divalidasi sintaksis
- [ ] **Belum diuji pada hardware fisik** — ESP32 belum dirakit

> Dokumentasi bagian ini adalah **rancangan**, bukan hasil pengukuran pada alat.
> Jangan mengklaim pengujian fisik yang belum dilakukan.

## Spesifikasi komunikasi (kontrak dengan ROS2)

Format serial per baris, **115200 baud**, satu JSON per baris, 10 Hz:

```json
{"distance": 25.5, "water_detected": true}
```

- `distance` — jarak dalam **cm**. Nilai `<= 0` atau di luar rentang
  menandai **data tidak valid** → ROS2 mengklasifikasi `UNKNOWN`.
- `water_detected` — `true` / `false`.

Topik ROS2 yang dihasilkan Anggota A:

- `/smart_cane/distance` — `std_msgs/msg/Float32`
- `/smart_cane/water_detected` — `std_msgs/msg/Bool`
- `/smart_cane/danger_level` — `std_msgs/msg/String`

Klasifikasi: `CLEAR` · `OBSTACLE` (≤ 50 cm) · `WATER` · `OBSTACLE_AND_WATER` · `UNKNOWN`.

## Konfigurasi pin (ringkas)

| Fungsi | Pin ESP32 | Arah |
|--------|-----------|------|
| TRIG HC-SR04 | GPIO16 | output |
| ECHO HC-SR04 | GPIO17 | input — **lewat divider 1 kΩ / 2 kΩ** |
| DO sensor air | GPIO26 | input |
| AO sensor air | GPIO34 | input (ADC, opsional) |
| Buzzer | GPIO25 | output |
| Motor getar | GPIO27 | output — **lewat modul driver** |
| LED status | GPIO2 | output (LED onboard) |

Detail dan alasan pemilihan: [`pin_configuration.md`](pin_configuration.md).

## Peringatan keselamatan komponen

1. **GPIO ESP32 maksimum 3,3 V.** Sinyal ECHO HC-SR04 setinggi 5 V
   **wajib** lewat voltage divider (R1 = 1 kΩ, R2 = 2 kΩ → 3,33 V).
2. **Motor getar wajib lewat modul driver.** Jangan langsung ke GPIO
   (arus GPIO maksimal ±12 mA).
3. Semua GND komponen harus saling terhubung (common ground).
4. FC-37 diberi VCC 3,3 V agar level DO langsung aman ke GPIO.

## Cara program ESP32 (untuk pemula)

### Prasyarat

- Arduino IDE 2.x terpasang di laptop.
- Board ESP32 terpasang (sekali saja):
  1. `File → Preferences → Additional Boards Manager URLs`:
     ```
     https://espressif.github.io/arduino-esp32/package_esp32_index.json
     ```
  2. `Tools → Boards Manager → cari "esp32" → Install`
     (**ESP32 by Espressif**).
  3. `Tools → Board → ESP32 Dev Module`.

### Langkah upload

1. Colok ESP32 ke laptop lewat kabel micro-USB.
2. Buka `smart_cane.ino` di Arduino IDE.
3. Pilih port: `Tools → Port → COMx` (port ESP32).
4. Klik tombol **Verify (✓)** — pastikan tidak ada error.
5. Klik tombol **Upload (→)**.
6. Buka `Tools → Serial Monitor`, set baud **115200**.
7. Pastikan muncul baris JSON, contoh:
   ```
   # Smart Assistive Cane ESP32 siap
   {"distance": 120.4, "water_detected": false}
   {"distance": 118.9, "water_detected": false}
   ```

### Perintah serial (opsional)

| Perintah | Fungsi |
|----------|--------|
| `SET 40` | Ubah ambang rintangan menjadi 40 cm (rentang 10–300) |

Kirim perintah lewat Serial Monitor (pilih **Newline** sebagai
line ending), lalu lihat balasan `# OK threshold = 40.0`.

## Pola peringatan lokal (mandiri tanpa ROS2)

Peringatan berjalan sepenuhnya di ESP32 — **tidak butuh komputer/ROS2**:

| Kondisi | Buzzer | Motor getar |
|---------|--------|-------------|
| `CLEAR` | senyap | mati |
| `OBSTACLE` | bunyi makin cepat saat makin dekat (periode 600 ms → 80 ms) | mati |
| `WATER` | beep panjang tiap 500 ms | **menyala terus** |
| `OBSTACLE_AND_WATER` | beep cepat tiap 250 ms | **menyala terus** |

LED onboard: menyala solid saat `CLEAR`, berkedip saat ada bahaya.

## Rencana pengujian hardware

> Bagian ini adalah **rencana**, bukan hasil. Centang saat benar-benar dilakukan.

- [ ] Rangkaian dirakit sesuai `schematic.png`
- [ ] Upload firmware tanpa error
- [ ] Uji jarak: objek 10 / 30 / 50 / 100 cm — cocok dengan Serial Monitor
- [ ] Uji genangan air: siram air pada FC-37 — `water_detected` berubah `true`
- [ ] Uji buzzer & motor **tanpa komputer** (daya dari power bank)
- [ ] Uji ambang `SET 40`
- [ ] Uji serial JSON ke laptop Anggota A (rosbridge)

## Troubleshooting

| Gejala | Kemungkinan penyebab | Solusi |
|--------|----------------------|--------|
| Upload gagal / port tidak muncul | Kabel hanya untuk charge | Ganti kabel data micro-USB |
| `{"distance": -1.0, ...}` terus | ECHO tidak masuk / sensor rusak | Cek voltage divider & kabel TRIG/ECHO |
| Jarak tidak stabil | Motor/buzzer mengganggu supply | Tambah kapasitor 100 µF dekat motor |
| ESP32 reset terus saat motor nyala | Arus drop / brown-out | Pakai power bank bertenaga, pisahkan supply motor |
| `water_detected` selalu `true` | Level DO terbalik pada modul | Ubah `WATER_ACTIVE_LEVEL` di firmware jadi `HIGH` |
| Boot masuk mode download terus | GPIO0 tertekan saat reset | Lepas tekanan pada pin GPIO0 saat boot |

## Struktur (kontrak ke Anggota B)

```
hardware/
- smart_cane.ino
- schematic.png
- schematic.svg
- pin_configuration.md
- components.md
- README.md
```
