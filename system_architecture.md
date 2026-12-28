# System Architecture

## Smart Assistive Cane

Arsitektur sistem dirancang menggunakan ESP32 sebagai
mikrokontroler, ROS2 sebagai middleware robotika, dan
website sebagai antarmuka monitoring.

## 1. Hardware Layer

- Sensor ultrasonik untuk mengukur jarak objek.
- Sensor air untuk mendeteksi keberadaan air.
- ESP32 untuk membaca dan mengolah data sensor.
- Buzzer untuk memberikan peringatan suara.
- Motor getar untuk memberikan peringatan getaran.

## 2. Communication Layer

Komunikasi ESP32 dengan ROS2 menggunakan USB Serial.

| Parameter | Spesifikasi |
|---|---|
| Baud rate | 115200 |
| Format | JSON per baris |
| Satuan jarak | cm |
| Protokol | USB Serial |

Contoh data:

```json
{"distance": 25.5, "water_detected": true}
```

## 3. ROS2 Layer

| Node | Fungsi |
|---|---|
| Sensor Publisher | Menerima dan memublikasikan data sensor |
| Safety Processor | Mengklasifikasikan kondisi |
| Monitoring Subscriber | Menerima informasi sensor dan kondisi |
| Dummy Publisher | Menghasilkan data simulasi |

### ROS2 Topics

| Topic | Message Type |
|---|---|
| /smart_cane/distance | std_msgs/msg/Float32 |
| /smart_cane/water_detected | std_msgs/msg/Bool |
| /smart_cane/danger_level | std_msgs/msg/String |

## 4. Application Layer

Dashboard monitoring dirancang menggunakan HTML,
CSS, dan JavaScript.

Komunikasi dengan ROS2 menggunakan rosbridge WebSocket
pada port 9090.

Dashboard memiliki dua mode:

- Demo Mode: menggunakan data simulasi.
- Live Mode: menerima data dari ROS2.

## 5. Klasifikasi Kondisi

| Status | Kondisi |
|---|---|
| CLEAR | Data valid, jarak > 50 cm, dan air tidak terdeteksi |
| OBSTACLE | Data valid, jarak <= 50 cm, dan air tidak terdeteksi |
| WATER | Data valid, jarak > 50 cm, dan air terdeteksi |
| OBSTACLE_AND_WATER | Data valid, jarak <= 50 cm, dan air terdeteksi |
| UNKNOWN | Data tidak valid, kedaluwarsa, atau koneksi terputus |

## 6. Penanganan Gangguan

Peringatan lokal dirancang agar tetap berfungsi
tanpa koneksi ROS2 maupun dashboard.

Data tidak valid tidak boleh dianggap sebagai CLEAR.

Dashboard tidak boleh mengganti data Live dengan
data simulasi secara otomatis ketika koneksi terputus.

## 7. Status Implementasi

Dokumen ini merupakan spesifikasi rancangan sistem.
Implementasi akhir akan disesuaikan dengan source code
dan hasil pengujian hardware, ROS2, serta dashboard.


## Pembaruan status (27 Desember 2026)

Source code firmware, package ROS2 dan dashboard telah tersedia. Diagram/panduan tetap menjelaskan rancangan sistem; demonstrasi serial virtual dan dashboard Demo terdokumentasi, dashboard LIVE telah diuji menggunakan simulasi ROS2, sedangkan integrasi ESP32 fisik belum terverifikasi. Lihat [hasil pengujian](test_results.md) dan [kendala](docs/troubleshooting.md).
