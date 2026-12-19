# System Test Results

## Smart Assistive Cane

## 1. Tujuan Pengujian

Pengujian bertujuan mengevaluasi rancangan sistem
deteksi rintangan, deteksi genangan air, klasifikasi
kondisi, komunikasi ROS2, dan dashboard monitoring.

## 2. Parameter Pengujian

| Parameter | Nilai |
|---|---|
| Mikrokontroler pengembangan | ESP32 |
| Middleware | ROS2 Jazzy |
| Ambang jarak | 50 cm |
| Baud rate | 115200 |
| Format komunikasi | JSON |
| WebSocket port | 9090 |

## 3. Data Simulasi

Data berikut merupakan data dummy yang disiapkan
untuk skenario pengujian algoritma dan dashboard.

| No. | Jarak (cm) | Air Terdeteksi | Status yang Diharapkan |
|---|---:|---|---|
| 1 | 150 | False | CLEAR |
| 2 | 100 | False | CLEAR |
| 3 | 75 | False | CLEAR |
| 4 | 50 | False | OBSTACLE |
| 5 | 35 | False | OBSTACLE |
| 6 | 20 | False | OBSTACLE |
| 7 | 120 | True | WATER |
| 8 | 80 | True | WATER |
| 9 | 45 | True | OBSTACLE_AND_WATER |
| 10 | 25 | True | OBSTACLE_AND_WATER |
| 11 | 10 | True | OBSTACLE_AND_WATER |
| 12 | Invalid | - | UNKNOWN |

## 4. Distribusi Data Simulasi

| Klasifikasi | Jumlah Skenario |
|---|---:|
| CLEAR | 3 |
| OBSTACLE | 3 |
| WATER | 2 |
| OBSTACLE_AND_WATER | 3 |
| UNKNOWN | 1 |
| Total | 12 |

## 5. Visualisasi Data Simulasi

```mermaid
pie showData
    title Distribusi Skenario Simulasi
    "CLEAR" : 3
    "OBSTACLE" : 3
    "WATER" : 2
    "OBSTACLE_AND_WATER" : 3
    "UNKNOWN" : 1
```

## 6. Skenario Pengujian Fungsional

| No. | Pengujian | Hasil yang Diharapkan | Status Aktual |
|---|---|---|---|
| 1 | Sensor ultrasonik | Jarak objek terbaca | Menunggu pengujian |
| 2 | Sensor air | Keberadaan air terdeteksi | Menunggu pengujian |
| 3 | Buzzer | Peringatan suara aktif | Menunggu pengujian |
| 4 | Motor getar | Peringatan getaran aktif | Menunggu pengujian |
| 5 | Serial ESP32 | Data JSON terkirim | Menunggu pengujian |
| 6 | ROS2 Publisher | Data dipublikasikan | Menunggu pengujian |
| 7 | ROS2 Subscriber | Data diterima | Menunggu pengujian |
| 8 | Safety Processor | Klasifikasi sesuai | Menunggu pengujian |
| 9 | Rosbridge | WebSocket terhubung | Menunggu pengujian |
| 10 | Dashboard | Informasi sensor tampil | Menunggu pengujian |
| 11 | Gangguan koneksi | Status UNKNOWN | Menunggu pengujian |

## 7. Analisis Data Simulasi

Dataset simulasi terdiri atas 12 skenario yang
mencakup lima klasifikasi kondisi sistem.

Ambang jarak 50 cm digunakan sebagai parameter
awal untuk menentukan keberadaan rintangan.

Kombinasi data jarak dan status sensor air digunakan
sebagai dasar klasifikasi kondisi.

Data ini dapat digunakan sebagai acuan pengujian
algoritma ROS2 dan dashboard monitoring.

## 8. Dokumentasi Pengujian Aktual

Dokumentasi berikut akan ditambahkan setelah
implementasi dan pengujian selesai:

- Dokumentasi hardware.
- Screenshot serial monitor.
- Screenshot terminal ROS2.
- Screenshot dashboard.
- Hasil pengujian integrasi sistem.

## 9. Kesimpulan Sementara

Dataset simulasi telah disiapkan untuk mencakup
seluruh kategori klasifikasi yang direncanakan.

Keberhasilan implementasi, akurasi sensor,
keandalan komunikasi, dan performa sistem
belum dapat disimpulkan sebelum pengujian aktual.

## Disclaimer

Seluruh angka pada bagian data simulasi merupakan
data dummy, bukan hasil pengukuran sensor fisik
atau bukti keberhasilan implementasi ESP32 dan ROS2.
