# Daftar Komponen — Smart Assistive Cane (ESP32)

## A. Prototipe yang sudah tersedia (proyek sebelumnya, Arduino Nano)

| # | Komponen | Jumlah | Keterangan |
|---|----------|--------|------------|
| 1 | Arduino Nano | 1 | TIDAK dipakai di versi baru — hanya referensi migrasi |
| 2 | Sensor ultrasonik | 1 | Tipe terkonfirmasi: **HC-SR04** (5 V, 4 pin: VCC, Trig, Echo, GND) |
| 3 | Sensor air | 1 | Tipe terkonfirmasi: **Rain Sensor FC-37** (modul komparator LM393, pin VCC, GND, DO, AO) |
| 4 | Buzzer | 1 | Umumnya aktif — cukup diberi tegangan langsung |
| 5 | Motor getar (pager motor) | 1 | Pada prototipe langsung dari pin Arduino Nano |
| 6 | Baterai 9V + konektor | 1 | Sumber daya prototipe |
| 7 | Enclosure / bodi tongkat | 1 | Dapat dipakai ulang |

> Catatan: pada prototipe Arduino Nano, motor getar dijalankan langsung dari pin.
> Pada rancangan ESP32, **motor getar wajib lewat modul driver** (lihat bagian B).

## B. Komponen tambahan untuk migrasi ke ESP32

| # | Komponen | Jumlah | Keterangan |
|---|----------|--------|------------|
| 1 | **ESP32 DevKit V1 (WROOM-32)** | 1 | Board pengganti Arduino Nano |
| 2 | **Voltage divider** untuk ECHO HC-SR04 | 1 set | 2 resistor: **1 kΩ (R1) + 2 kΩ (R2)** — WAJIB karena ECHO HC-SR04 = 5 V sedangkan GPIO ESP32 maksimum 3,3 V |
| 3 | **Modul driver motor getar** | 1 | Modul dengan transistor/MOSFET onboard — dijalankan dengan sinyal HIGH/LOW 3,3 V dari GPIO |
| 4 | Buzzer aktif 5 V | 1 | Dari prototipe; boleh via modul driver jika arus > 12 mA |
| 5 | Resistor 10 kΩ (R3) | 1 | Pull-up/series opsional untuk DO sensor air |
| 6 | Kapasitor 100 µF (C1) | 1 | Stabilisasi tegangan motor |
| 7 | Kapasitor 10 µF (C2) | 1 | Stabilisasi 3,3 V ESP32 |
| 8 | Diode 1N4007 (D1) | 1 | Proteksi arus balik (flyback) untuk motor — disarankan |
| 9 | Micro-USB / kabel data | 1 | Untuk program & telemetry serial |
| 10 | Baterai 5 V (power bank / Li-ion 18650 + boost) | 1 | Catatan sumber daya di bagian E |

## C. Perhitungan voltage divider (ECHO HC-SR04 → GPIO ESP32)

HC-SR04 mengeluarkan pulsa ECHO setinggi **5 V**. GPIO ESP32 hanya tahan **3,3 V**.

```
ECHO (5V) ──[ R1 = 1 kΩ ]──┬── GPIO17 ESP32 (max 3,3 V)
                           │
                         [ R2 = 2 kΩ ]
                           │
                          GND
```

Rumus:

```
Vout = Vin × R2 / (R1 + R2) = 5 V × 2 / (1 + 2) = 3,33 V   ← batas aman GPIO ESP32
```

- **R1 = 1 kΩ** dan **R2 = 2 kΩ** dipilih agar arus bocor kecil (≈1,7 mA)
  dan hasil bagi tegangan tepat di 3,3 V.
- Alternatif toleran: R1 = 2 kΩ, R2 = 3,3 kΩ (Vout ≈ 3,03 V — lebih aman).
- **TRIG** tidak perlu divider (keluaran ESP32 3,3 V masih diterima HC-SR04 sebagai HIGH).

## D. Kompatibilitas tegangan & proteksi

| Hal | Penjelasan |
|-----|-----------|
| GPIO ESP32 | Rentang kerja 0–3,3 V. **Tidak tahan 5 V.** Semua sinyal 5 V wajib dibagi/diturunkan. |
| HC-SR04 VCC | 5 V (optimal). Boleh 3,3 V tapi jarak maksimal menurun. |
| FC-37 VCC | Boleh 3,3 V maupun 5 V. Pada rancangan ini **VCC = 3,3 V** agar DO langsung aman ke GPIO. |
| DO sensor air | Saat VCC = 3,3 V, level DO = 3,3 V → aman ke GPIO tanpa divider. |
| AO sensor air | Masuk ke GPIO34 (input-only, ADC1). Opsional, dipakai untuk kalibrasi. |
| Motor getar | Jangan di-drive langsung dari GPIO (arsus maks ~12 mA, motor butuh puluhan mA). **Wajib modul driver.** |
| Proteksi arus | Tambahkan diode flyback (1N4007) paralel motor bila modul driver tidak menyediakannya. |
| Buzzer aktif | ≈ 20–30 mA — lewat modul driver atau transistor bila GPIO tidak kuat. |
| Kapasitor | 100 µF dekat motor (redam noise), 10 µF dekat VCC ESP32. |

## E. Sumber daya

| Opsi | Keterangan |
|------|-----------|
| **Opsi 1 — Power bank 5 V** | Paling aman & mudah untuk demo/pengujian. Colok ke port micro-USB ESP32. |
| **Opsi 2 — Baterai 9V (dari prototipe)** | Butuh **modul buck converter 9 V → 5 V** (mis. LM2596 / MP1584). Jangan langsung ke VIN ESP32 untuk pemakaian lama. |
| **Opsi 3 — Li-ion 18650 + boost 5 V** | Paling ringkas untuk jangka panjang; butuh modul boost 5 V dan pengawas pengisian (TP4056). |

> Prototipe lama memakai baterai 9V langsung ke Arduino Nano (VIN).
> Untuk ESP32, **disarankan Opsi 1 (power bank)** saat pengujian pertama.

## F. Migrasi Arduino Nano → ESP32 (ringkas)

| Aspek | Arduino Nano (prototipe) | ESP32 (rancangan) |
|-------|--------------------------|--------------------|
| Mikrokontroler | ATmega328P, 5 V | Xtensa LX6, 3,3 V |
| Pin GPIO | 5 V tolerant sebagian | **Tidak 5 V tolerant** → butuh voltage divider |
| Motor getar | Bisa langsung dari pin (tidak disarankan) | **Wajib modul driver** |
| Serial | USB-Serial (baud bebas) | USB-Serial native, **115200** ke ROS2 |
| Format data | Serial teks bebas | **JSON per baris** sesuai kontrak ROS2 |
| Peringatan lokal | Buzzer + motor | Buzzer + motor + LED status |

## G. Status pengujian komponen

- [x] Tipe komponen prototipe dikonfirmasi (HC-SR04, FC-37, modul driver, ESP32 DevKit WROOM)
- [ ] Rangkaian dirakit pada hardware fisik
- [ ] Pengujian pembacaan sensor jarak
- [ ] Pengujian deteksi genangan air
- [ ] Pengujian buzzer & motor getar mandiri (tanpa komputer)
- [ ] Pengujian serial JSON ke laptop

> **Status saat ini: rancangan BELUM diuji pada hardware fisik.**
> Seluruh tabel di atas adalah rancangan berdasarkan spesifikasi komponen,
> bukan hasil pengukuran pada alat.
