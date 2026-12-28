# User Guide

## Smart Assistive Cane

## 1. Persiapan Sistem

1. Periksa kondisi fisik tongkat.
2. Periksa sensor dan sambungan komponen.
3. Pastikan sumber daya sesuai dengan rangkaian.
4. Aktifkan sistem mikrokontroler.
5. Periksa fungsi buzzer dan motor getar.

## 2. Pengoperasian Prototipe

Sensor ultrasonik dirancang untuk membaca jarak objek,
sedangkan sensor air mendeteksi keberadaan air pada
area sensor.

Buzzer dan motor getar memberikan peringatan
berdasarkan kondisi yang terdeteksi.

## 3. Pengoperasian Dashboard

1. Buka halaman dashboard.
2. Pilih mode pengoperasian.
3. Gunakan Demo Mode untuk simulasi.
4. Gunakan Live Mode untuk menerima data ROS2.
5. Periksa status koneksi.
6. Amati indikator jarak, air, dan kondisi bahaya.

## 4. Interpretasi Status

| Status | Keterangan |
|---|---|
| CLEAR | Tidak ada bahaya terdeteksi oleh sensor |
| OBSTACLE | Rintangan terdeteksi |
| WATER | Air terdeteksi |
| OBSTACLE_AND_WATER | Rintangan dan air terdeteksi |
| UNKNOWN | Data tidak tersedia atau tidak valid |

## 5. Troubleshooting

| Permasalahan | Pemeriksaan |
|---|---|
| Sensor tidak terbaca | Periksa kabel dan sumber daya |
| Buzzer tidak aktif | Periksa rangkaian dan program |
| Motor getar tidak aktif | Periksa driver dan sumber daya |
| ROS2 tidak menerima data | Periksa port serial dan baud rate |
| Dashboard tidak terhubung | Periksa rosbridge dan alamat WebSocket |
| Status UNKNOWN | Periksa validitas data dan koneksi |

## 6. Keselamatan

Smart Assistive Cane merupakan prototipe akademis
yang masih memerlukan pengujian.

Status CLEAR tidak menjamin lingkungan bebas bahaya.

Pengujian dilakukan dalam lingkungan terkendali.
Prototipe tidak digunakan sebagai pengganti alat bantu
mobilitas standar yang telah teruji.

## 7. Status Dokumentasi

Panduan akan diperbarui berdasarkan implementasi
dan hasil pengujian aktual.


## Pembaruan status (27 Desember 2026)

Source code firmware, package ROS2 dan dashboard telah tersedia. Diagram/panduan tetap menjelaskan rancangan sistem; demonstrasi serial virtual dan dashboard Demo terdokumentasi, dashboard LIVE telah diuji menggunakan simulasi ROS2, sedangkan integrasi ESP32 fisik belum terverifikasi. Lihat [hasil pengujian](test_results.md) dan [kendala](docs/troubleshooting.md).
