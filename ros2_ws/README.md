# ROS 2 Workspace – Smart Assistive Cane

## Penanggung Jawab

Adelya Dwi Putri (123430034)

## 1. Deskripsi

Workspace ROS 2 untuk komunikasi data sensor, pengolahan informasi, klasifikasi kondisi bahaya, dan integrasi sistem Smart Assistive Cane.

Sistem menggunakan ROS 2 Jazzy pada Ubuntu 24.04. ESP32 direncanakan mengirimkan data sensor melalui komunikasi serial USB.

## 2. Teknologi

- Ubuntu 24.04 LTS
- ROS 2 Jazzy
- Python 3
- PySerial
- rosbridge_server
- ESP32 (integrasi perangkat keras lanjutan)

## 3. Struktur Package

```text
ros2_ws/
├── README.md
├── tools/
│   └── serial_dummy_device.py
└── src/
    └── smart_cane/
        ├── launch/
        │   └── smart_cane_launch.py
        ├── resource/
        ├── smart_cane/
        │   ├── __init__.py
        │   ├── dummy_publisher.py
        │   ├── sensor_publisher.py
        │   ├── safety_processor.py
        │   └── monitoring_subscriber.py
        ├── test/
        ├── package.xml
        ├── setup.py
        └── setup.cfg
```

## 4. Instalasi dan Persiapan

### 4.1 Instalasi ROS 2 Jazzy

ROS 2 Jazzy digunakan pada Ubuntu 24.04. Panduan instalasi resmi:

https://docs.ros.org/en/jazzy/Installation.html

Setiap membuka terminal baru, aktifkan ROS 2:

```bash
source /opt/ros/jazzy/setup.bash
```

### 4.2 Instalasi Dependensi

```bash
sudo apt update
sudo apt install python3-serial ros-jazzy-rosbridge-server -y
```

Pastikan colcon tersedia:

```bash
sudo apt install python3-colcon-common-extensions -y
```

### 4.3 Pembuatan Workspace

```bash
mkdir -p ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws/src
cd ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws
```

### 4.4 Pembuatan Package

```bash
cd ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws/src
ros2 pkg create --build-type ament_python smart_cane --dependencies rclpy std_msgs
```

Source code package kemudian ditempatkan di dalam folder `src/smart_cane`.

## 5. ROS 2 Nodes

| Node | Fungsi |
|---|---|
| dummy_publisher | Mengirim data sensor simulasi |
| sensor_publisher | Membaca data sensor dari komunikasi serial |
| safety_processor | Mengolah data dan menentukan status bahaya |
| monitoring_subscriber | Menerima dan menampilkan status bahaya |

### 5.1 Dummy Publisher

Mengirim data jarak dan status air secara berkala untuk pengujian tanpa perangkat keras.

### 5.2 Sensor Publisher

Membaca data JSON dari serial USB dengan baud rate 115200, kemudian menerbitkan data jarak dan status air ke ROS 2.

Format data serial:

```json
{"distance": 25.5, "water_detected": true}
```

### 5.3 Safety Processor

Mengklasifikasikan kondisi berdasarkan jarak dan deteksi air.

| Status | Kondisi |
|---|---|
| CLEAR | Tidak ada bahaya terdeteksi |
| OBSTACLE | Jarak <= 50 cm |
| WATER | Air terdeteksi |
| OBSTACLE_AND_WATER | Halangan dan air terdeteksi |
| UNKNOWN | Data tidak valid atau koneksi sensor terputus |

Threshold awal adalah 50 cm dan dapat diubah melalui parameter. Timeout data sensor adalah 3 detik.

### 5.4 Monitoring Subscriber

Menerima status dari topic `/smart_cane/danger_level` dan menampilkannya pada terminal.

## 6. ROS 2 Topics

| Topic | Message Type | Keterangan |
|---|---|---|
| /smart_cane/distance | std_msgs/msg/Float32 | Data jarak dalam cm |
| /smart_cane/water_detected | std_msgs/msg/Bool | Status deteksi air |
| /smart_cane/danger_level | std_msgs/msg/String | Klasifikasi bahaya |

## 7. Build Package

Dari direktori workspace:

```bash
cd ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws
source /opt/ros/jazzy/setup.bash
colcon build --packages-select smart_cane
source install/setup.bash
```

Periksa executable:

```bash
ros2 pkg executables smart_cane
```

## 8. Menjalankan Node

### 8.1 Dummy Publisher

```bash
ros2 run smart_cane dummy_publisher
```

### 8.2 Safety Processor

```bash
ros2 run smart_cane safety_processor
```

### 8.3 Monitoring Subscriber

```bash
ros2 run smart_cane monitoring_subscriber
```

### 8.4 Sensor Publisher

```bash
ros2 run smart_cane sensor_publisher --ros-args -p serial_port:=/dev/ttyUSB0
```

Sesuaikan nama port serial dengan perangkat yang digunakan.

## 9. Pengujian Serial Virtual

File simulasi berada pada `tools/serial_dummy_device.py`.

Jalankan simulator:

```bash
python3 tools/serial_dummy_device.py
```

Simulator membuat port serial virtual dan mengirim empat variasi data sensor.

Pada terminal lain, jalankan:

```bash
source /opt/ros/jazzy/setup.bash
cd ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws
source install/setup.bash
ros2 run smart_cane sensor_publisher --ros-args -p serial_port:=/dev/pts/3
```

Ganti `/dev/pts/3` sesuai port yang ditampilkan simulator.

Pengujian ini merupakan simulasi komunikasi serial virtual, bukan pengujian ESP32 fisik.

## 10. Pengujian Topic

Periksa daftar topic:

```bash
ros2 topic list
```

Periksa data jarak:

```bash
ros2 topic echo /smart_cane/distance
```

Periksa status air:

```bash
ros2 topic echo /smart_cane/water_detected
```

Periksa klasifikasi bahaya:

```bash
ros2 topic echo /smart_cane/danger_level
```

## 11. Launch File

Launch file menjalankan sensor publisher, safety processor, monitoring subscriber, dan rosbridge websocket secara bersamaan.

Jalankan:

```bash
ros2 launch smart_cane smart_cane_launch.py
```

Port serial default adalah `/dev/ttyUSB0` dengan baud rate 115200.

## 12. Rosbridge Integration

Rosbridge digunakan sebagai penghubung komunikasi ROS 2 dengan dashboard melalui WebSocket.

Port default:

```text
9090
```

Alamat lokal:

```text
ws://localhost:9090
```

Dashboard direncanakan menerima topic:

- `/smart_cane/distance`
- `/smart_cane/water_detected`
- `/smart_cane/danger_level`

Pengujian koneksi dashboard secara langsung perlu dilakukan bersama pengembang dashboard.

## 13. Kendala dan Penanganan

| Kendala | Penanganan |
|---|---|
| Perintah ROS 2 tidak dikenali | Jalankan `source /opt/ros/jazzy/setup.bash` |
| Package tidak ditemukan | Build workspace dan jalankan `source install/setup.bash` |
| Serial port tidak ditemukan | Periksa port perangkat atau gunakan port virtual untuk simulasi |
| Data serial tidak valid | Periksa format JSON dan tipe data |
| Status menjadi UNKNOWN | Periksa koneksi dan pembaruan data sensor |
| Rosbridge tidak berjalan | Pastikan paket rosbridge server terinstal dan port 9090 tersedia |

## 14. Status Implementasi

- Instalasi ROS 2 Jazzy: selesai.
- Pembuatan package dan node: selesai.
- Pengujian publisher dan subscriber: selesai.
- Pengujian klasifikasi kondisi: selesai.
- Pengujian serial virtual: selesai.
- Pengujian launch file: selesai.
- Instalasi dan pengaktifan rosbridge: selesai.
- Pengujian ESP32 fisik: belum dilakukan.
- Pengujian integrasi dashboard: berhasil dengan data simulasi ROS2 melalui rosbridge.

## 15. Referensi

- Dokumentasi ROS 2 Jazzy: https://docs.ros.org/en/jazzy/
- Dokumentasi rosbridge: https://github.com/RobotWebTools/rosbridge_suite

## 16. Dokumentasi Pengujian

### Struktur Package
![Struktur package](../docs/screenshots/package_structure.png)

### RQT Graph
![RQT Graph](../docs/screenshots/rqt_graph_complete.png)

### Hasil Pengujian Klasifikasi
![Pengujian klasifikasi](../docs/screenshots/classification_test.png)

### Pengujian Serial Virtual
![Pengujian serial virtual](../docs/screenshots/serial_test.png)

### Pengujian Launch File dan Rosbridge
![Launch dan rosbridge](../docs/screenshots/launch_rosbridge.png)

## 17. Catatan Evaluasi Akhir

RQT Graph lengkap telah menampilkan monitoring subscriber. Validasi jarak nol telah diperbaiki dengan hasil mock test 11/11 PASS.

Jalankan dummy publisher atau sensor publisher secara bergantian. Verifikasi ulang peringatan node duplikat masih diperlukan.

Lihat [troubleshooting](../docs/troubleshooting.md) dan [hasil evaluasi](../test_results.md).

## 18. Pengujian Dashboard LIVE ROS2

Integrasi dashboard melalui rosbridge WebSocket port 9090 berhasil diuji menggunakan data simulasi ROS2.

![Dashboard LIVE](../docs/screenshots/dashboard_live_monitoring.png)


[Koneksi LIVE](../docs/screenshots/dashboard_live_connection.png) | [Tanpa data sensor](../docs/screenshots/dashboard_sensor_timeout.png) | [Koneksi terputus](../docs/screenshots/dashboard_disconnected.png)

Pengujian integrasi ESP32 dan sensor fisik masih diperlukan.


## Alternatif Docker dan keyboard

Lihat [panduan Docker dan Codespaces](../docker_codespaces_guide.md) untuk build, input keyboard (`tools/keyboard_publisher.py`, dijalankan dengan `python3` menggunakan rclpy), dan RQT virtual.
