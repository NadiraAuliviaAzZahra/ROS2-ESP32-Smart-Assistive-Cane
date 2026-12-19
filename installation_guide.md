# Installation Guide

## 1. System Requirements

### Hardware

- ESP32
- Sensor ultrasonik
- Sensor air
- Buzzer
- Motor getar
- Rangkaian pendukung
- Sumber daya yang sesuai
- Kabel USB

### Software

- Ubuntu 24.04
- ROS2 Jazzy
- Python 3
- PySerial
- Arduino IDE
- Rosbridge Server
- Web browser

## 2. Hardware Setup

1. Verifikasi tipe dan spesifikasi komponen.
2. Rakit komponen sesuai skematik yang telah diperiksa.
3. Periksa kompatibilitas tegangan dan sumber daya.
4. Upload program ESP32 melalui Arduino IDE.
5. Hubungkan ESP32 dengan komputer melalui USB.
6. Periksa komunikasi serial pada baud rate 115200.

Konfigurasi pin dan skematik final akan ditambahkan
setelah rancangan hardware selesai.

## 3. ROS2 Setup

Panduan instalasi resmi:

https://docs.ros.org/en/jazzy/Installation.html

Setelah ROS2 Jazzy terinstal, aktifkan environment:

```bash
source /opt/ros/jazzy/setup.bash
```

Instal dependensi komunikasi:

```bash
sudo apt update
sudo apt install python3-serial
sudo apt install ros-jazzy-rosbridge-server
```

Setelah source code ROS2 tersedia, lakukan build
dari direktori ros2_ws:

```bash
colcon build --symlink-install
source install/setup.bash
```

Perintah menjalankan node akan ditambahkan setelah
package ROS2 selesai dikembangkan.

## 4. Rosbridge Setup

Jalankan rosbridge WebSocket:

```bash
ros2 launch rosbridge_server rosbridge_websocket_launch.xml
```

Alamat koneksi lokal:

```text
ws://localhost:9090
```

## 5. Dashboard Setup

Setelah source code dashboard tersedia:

1. Buka folder dashboard.
2. Buka index.html menggunakan web browser.
3. Pilih Demo Mode untuk simulasi.
4. Pilih Live Mode untuk koneksi ROS2.
5. Masukkan alamat WebSocket yang sesuai.
6. Hubungkan dashboard.

## 6. Status Panduan

Panduan ini merupakan rancangan awal instalasi.
Perintah dan dependensi akan diverifikasi setelah
source code seluruh anggota tersedia.
