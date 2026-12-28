# Panduan Instalasi dan Menjalankan Sistem

Panduan diselaraskan dengan snapshot 28 Desember 2026. Dashboard LIVE telah diuji dengan data simulasi ROS2; ESP32 fisik belum diuji. Untuk menjalankan ROS2 tanpa instalasi lokal, lihat [panduan Docker dan Codespaces](docker_codespaces_guide.md).

## 1. Hardware ESP32

Baca [panduan hardware](hardware/README.md), [daftar komponen](hardware/components.md), [konfigurasi pin](hardware/pin_configuration.md), dan [skematik](hardware/schematic.png). Pastikan level tegangan, driver motor, arus dan sumber daya diverifikasi sebelum perakitan. Gunakan Arduino IDE 2.x dan board ESP32 yang sesuai; buka `hardware/smart_cane.ino`, pilih board dan port, Verify, Upload, lalu periksa Serial Monitor 115200 baud. Tutup Serial Monitor sebelum membuka port di ROS2. Ini prosedur rancangan, bukan bukti bahwa ESP32 telah diuji.

## 2. Instalasi ROS2 Jazzy pada Ubuntu 24.04

Ikuti [instalasi resmi ROS2 Jazzy](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html) untuk locale, repositori paket dan instalasi ROS2 desktop. Setelah instalasi:

```bash
source /opt/ros/jazzy/setup.bash
sudo apt update
sudo apt install python3-colcon-common-extensions python3-serial ros-jazzy-rosbridge-server ros-jazzy-rqt-graph tree
```

Unduh repository (Code → Download ZIP) atau clone, kemudian ekstrak. Pada contoh berikut, direktori repository dianggap `~/ROS2-ESP32-Smart-Assistive-Cane`; sesuaikan dengan nama folder hasil ekstraksi.

## 3. Membuat workspace dan package (reproduksi dari awal)

Pada workspace baru yang kosong:

```bash
mkdir -p ~/smart_cane_reproduction/src
cd ~/smart_cane_reproduction/src
ros2 pkg create --build-type ament_python smart_cane --dependencies rclpy std_msgs
```

Salin empat program node dari [folder Python](ros2_ws/src/smart_cane/smart_cane/), launch file, resource, `setup.py`, `setup.cfg` dan `package.xml` dari [package](ros2_ws/src/smart_cane/). `setup.py` mendaftarkan executable melalui `console_scripts`; node menggunakan rclpy dan tipe pesan std_msgs. Jika menggunakan ZIP proyek, package sudah tersedia: jangan membuat ulang di lokasi yang sama.

## 4. Build package dari repository

```bash
cd ~/ROS2-ESP32-Smart-Assistive-Cane/ros2_ws
source /opt/ros/jazzy/setup.bash
colcon build --packages-select smart_cane
source install/setup.bash
ros2 pkg executables smart_cane
tree src/smart_cane
```

## 5. Jalankan demonstrasi tanpa hardware

Pada setiap terminal baru, jalankan `source /opt/ros/jazzy/setup.bash`, masuk ke `ros2_ws`, lalu `source install/setup.bash`.

| Terminal | Perintah |
|---|---|
| 1 | `ros2 run smart_cane dummy_publisher` |
| 2 | `ros2 run smart_cane safety_processor` |
| 3 | `ros2 run smart_cane monitoring_subscriber` |
| 4 (opsional) | `ros2 launch rosbridge_server rosbridge_websocket_launch.xml` |
| 5 | `ros2 run rqt_graph rqt_graph` |

Dummy publisher mengirim empat pasangan data (100/40 cm, false/true) setiap 2 detik. Safety processor menerbitkan status setiap 0,5 detik; monitoring subscriber menampilkan status ke terminal. RQT Graph: gunakan Nodes/Topics (all), refresh, pastikan semua node/topik terlihat. Periksa juga `ros2 node list`, `ros2 topic list`, `ros2 topic echo /smart_cane/danger_level`.

## 6. Demonstrasi input serial virtual

Hentikan dummy publisher dahulu. Dari workspace jalankan `python3 tools/serial_dummy_device.py` pada terminal baru. Catat port `/dev/pts/...` yang tercetak. Pada terminal ROS2 terpisah jalankan, dengan contoh port yang harus diganti:

```bash
ros2 run smart_cane sensor_publisher --ros-args -p serial_port:=/dev/pts/3
```

Processor dan subscriber tetap aktif. Mode ini bukan pengujian perangkat ESP32 fisik. Untuk ESP32 fisik, setelah rangkaian diverifikasi, ganti port virtual dengan port USB aktual, misalnya `/dev/ttyUSB0`. Launch gabungan tersedia melalui `ros2 launch smart_cane smart_cane_launch.py` (port default `/dev/ttyUSB0`); hentikan semua node manual dahulu karena launch ini sudah menjalankan publisher, processor, subscriber, dan rosbridge.

## 7. Dashboard

Mode Demo: buka `dashboard/index.html` di browser. Mode Live: dari root repository jalankan `python3 -m http.server 8080 --directory dashboard`, buka `http://localhost:8080`. Jalankan rosbridge dan node seperti di atas. Pilih Live dan hubungkan `ws://localhost:9090` (komputer sama) atau `ws://IP-KOMPUTER-ROS2:9090` (LAN tepercaya). Jangan mengekspos rosbridge ke internet publik. GitHub Pages HTTPS dapat memblokir koneksi WS tanpa TLS; gunakan server lokal untuk uji Live. Lihat [panduan dashboard](dashboard/README.md).

## Demonstrasi Input Keyboard

Mode keyboard merupakan alternatif input perangkat sesuai spesifikasi UAS. Program ini telah dijalankan pada ROS2 Jazzy melalui Docker di GitHub Codespaces. Input berupa pasangan jarak dalam cm dan status air (0/1), bukan pembacaan sensor fisik.

Setelah package berhasil di-build, buka tiga terminal dalam lingkungan ROS2 yang sama. Dari folder `ros2_ws`, pada setiap terminal jalankan:

```bash
source /opt/ros/jazzy/setup.bash
source install/setup.bash
```

Hentikan dummy publisher atau sensor publisher jika sedang berjalan agar tidak ada sumber data yang bersaing.

| Terminal | Perintah |
|---|---|
| 1 | `ros2 run smart_cane safety_processor` |
| 2 | `ros2 run smart_cane monitoring_subscriber` |
| 3 | `python3 tools/keyboard_publisher.py` |

Ketik `150 0`, `30 0`, `100 1`, dan `25 1` satu per satu pada terminal 3. Amati status pada terminal 2. Ketik `q` untuk mengakhiri publisher. Setelah data tidak diperbarui melebihi timeout 3 detik, status menjadi UNKNOWN. Hentikan node yang tersisa dengan Ctrl+C.

Pada komputer dengan lingkungan GUI dan paket rqt_graph, buka `ros2 run rqt_graph rqt_graph` ketika ketiga node aktif untuk mendokumentasikan topologi keyboard. Screenshot RQT yang tersedia saat ini berasal dari mode dummy, bukan mode keyboard.

Bukti: [kode keyboard](ros2_ws/tools/keyboard_publisher.py), [log subscriber](tests/evidence/keyboard_test.txt), dan [ringkasan log](docs/screenshots/keyboard_test.png.jpeg).

## 8. Verifikasi dan troubleshooting

- [Bukti tree package](docs/screenshots/package_structure.png)
- [RQT Graph lengkap](docs/screenshots/rqt_graph_complete.png) — menampilkan publisher, safety processor, monitoring subscriber, dan topik ROS2.
- [Bukti output subscriber](docs/screenshots/classification_test.png)
- [Bukti serial virtual](docs/screenshots/serial_test.png)
- [Kendala dan troubleshooting](docs/troubleshooting.md)
- [Panduan lengkap ROS2 anggota](ros2_ws/README.md)

Catat hasil aktual saat menjalankan sistem; jangan menggunakan data simulasi sebagai pengukuran fisik.
