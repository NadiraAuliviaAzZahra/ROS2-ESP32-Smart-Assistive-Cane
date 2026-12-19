# System Testing Documentation

## Identitas Pengujian

- Nama proyek: Smart Assistive Cane
- Tanggal pengujian:
- Nama penguji:
- Versi hardware:
- Versi software:
- Lokasi pengujian:

## Skenario Pengujian

| ID | Skenario | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| T01 | Tidak ada rintangan dan air | CLEAR | - | Belum diuji |
| T02 | Rintangan pada jarak <= 50 cm | OBSTACLE | - | Belum diuji |
| T03 | Air terdeteksi tanpa rintangan | WATER | - | Belum diuji |
| T04 | Rintangan dan air terdeteksi | OBSTACLE_AND_WATER | - | Belum diuji |
| T05 | Data sensor tidak valid | UNKNOWN | - | Belum diuji |
| T06 | Pengujian buzzer | Peringatan suara aktif | - | Belum diuji |
| T07 | Pengujian motor getar | Peringatan getaran aktif | - | Belum diuji |
| T08 | Komunikasi serial | JSON diterima ROS2 | - | Belum diuji |
| T09 | ROS2 publisher dan subscriber | Data topic diterima | - | Belum diuji |
| T10 | Dashboard Demo | Data simulasi tampil | - | Belum diuji |
| T11 | Dashboard Live | Data ROS2 tampil | - | Belum diuji |
| T12 | Koneksi terputus | Status UNKNOWN | - | Belum diuji |

## Dokumentasi Pengujian

Foto, screenshot terminal, dan screenshot dashboard
ditambahkan setelah pengujian dilakukan.

## Evaluasi

Menunggu hasil pengujian aktual.

## Kesimpulan

Belum dapat ditentukan sebelum pengujian selesai.

## Catatan

Data simulasi harus dibedakan dari data hardware.
Ambang 50 cm merupakan parameter awal demonstrasi.
Pengujian dilakukan secara terkendali dan bukan
validasi keselamatan penggunaan oleh tunanetra.
