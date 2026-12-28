# Alternatif Menjalankan ROS2 Jazzy melalui Docker dan GitHub Codespaces

Panduan ini menjelaskan alternatif menjalankan package `smart_cane` tanpa menginstal Ubuntu dan ROS2 secara langsung pada laptop. Metode ini digunakan untuk pengujian input keyboard dan output terminal pada proyek Smart Assistive Cane. GitHub Codespaces menyediakan komputer virtual berbasis cloud, sedangkan Docker menyediakan lingkungan runtime ROS2 Jazzy yang terisolasi.

> **Ruang lingkup:** Pengujian ini menggunakan data jarak dan status air yang dimasukkan melalui keyboard, bukan data sensor fisik ESP32. Integrasi perangkat keras dan dashboard live tidak diverifikasi melalui pengujian ini.

## 1. Membuka GitHub Codespaces

1. Masuk ke akun GitHub dan buka repository proyek yang telah diberi akses oleh pemilik. Jika menggunakan salinan untuk belajar, gunakan repository privat milik sendiri dengan izin pemilik kode.
2. Klik **Code → Codespaces → Create codespace on main**, atau buka Codespace yang sudah tersedia. Pastikan akun memiliki akses repository dan kuota Codespaces yang mencukupi.
3. Buka terminal Codespaces. Pastikan direktori aktif adalah root repository.
4. Periksa ketersediaan Docker:

```bash
pwd
ls
docker --version
docker info
```

## 2. Menjalankan container ROS2 Jazzy

Pada terminal Codespaces (di luar container), jalankan:

```bash
docker run --rm -it --name smart-cane-ros2 \
  -v "$PWD:/project:ro" \
  -w /project ros:jazzy-ros-base bash
```

Keterangan:

- `ros:jazzy-ros-base`: image resmi ROS yang berisi lingkungan dasar ROS2 Jazzy.
- `-it`: membuka terminal interaktif.
- `--name smart-cane-ros2`: memberi nama container.
- `-v "$PWD:/project:ro"`: memasang folder repository ke `/project` dalam mode baca saja.
- `-w /project`: menetapkan direktori kerja awal container.
- `--rm`: menghapus container ketika berhenti; file sementara di dalamnya tidak dipertahankan.

Setelah berhasil, perintah berikutnya dijalankan di dalam terminal container.

## 3. Menyiapkan workspace dan build package

```bash
source /opt/ros/jazzy/setup.bash
mkdir -p /tmp/smart_cane_ws
cp -r /project/ros2_ws/src /tmp/smart_cane_ws/
cd /tmp/smart_cane_ws
colcon build --symlink-install
source install/setup.bash
```

Workspace disalin ke `/tmp` karena folder repository pada container dipasang dalam mode baca saja. `colcon build` membangun package, sedangkan `source install/setup.bash` membuat package hasil build dapat dikenali oleh ROS2 pada terminal tersebut.

Indikator build yang berhasil adalah pesan `Summary: 1 package finished`. Nama package dan executable dapat diperiksa menggunakan:

```bash
ros2 pkg executables smart_cane
```

## 4. Menjalankan node dan input keyboard

Pada terminal container yang sama, jalankan kedua node berikut sebagai proses latar belakang:

```bash
ros2 run smart_cane safety_processor >/tmp/safety.log 2>&1 &
ros2 run smart_cane monitoring_subscriber >/tmp/monitor.log 2>&1 &
sleep 3
ros2 node list
```

Jalankan program keyboard yang tersimpan di repository:

```bash
python3 /project/ros2_ws/tools/keyboard_publisher.py
```

**Catatan:** Saat pengujian awal, program keyboard dijalankan dari `/tmp/keyboard_publisher.py`, lalu disimpan ke repository. Perintah di atas menggunakan lokasi file yang sudah tersimpan agar lebih mudah diikuti pembaca. Program ini merupakan alat pengujian tambahan di luar executable package `smart_cane`; karena tidak didaftarkan pada `setup.py`, eksekusinya menggunakan `python3`, bukan `ros2 run`. Meskipun demikian, program menggunakan library `rclpy` dan berkomunikasi melalui topic ROS2.

Program menerima dua nilai yang dipisahkan spasi: jarak dalam sentimeter dan status air (`0` = tidak terdeteksi, `1` = terdeteksi). Masukkan satu per satu:

| Input keyboard | Hasil klasifikasi yang diharapkan dan tercatat pada pengujian awal |
| --- | --- |
| `150 0` | `CLEAR` |
| `30 0` | `OBSTACLE` |
| `100 1` | `WATER` |
| `25 1` | `OBSTACLE_AND_WATER` |
| `q`, kemudian tunggu hingga timeout | `UNKNOWN` setelah data berhenti diterima |

Untuk melihat output subscriber secara langsung saat pengujian, buka terminal Codespaces kedua (di luar container) dan jalankan:

```bash
docker exec -it smart-cane-ros2 bash
tail -f /tmp/monitor.log
```

Tekan `Ctrl+C` untuk berhenti melihat log. Dari terminal container, hasil juga dapat diperiksa menggunakan:

```bash
grep -oE 'STATUS TONGKAT PINTAR: [A-Z_]+' /tmp/monitor.log | sort -u
```

### Memeriksa node ketika keyboard aktif

Pada terminal Codespaces lain, jalankan:

```bash
docker exec -it smart-cane-ros2 bash
source /opt/ros/jazzy/setup.bash
source /tmp/smart_cane_ws/install/setup.bash
ros2 node list
ros2 topic list
ros2 topic info /smart_cane/danger_level -v
```

Ketika keyboard publisher masih aktif, seharusnya ada tiga node: `/keyboard_publisher`, `/safety_processor`, dan `/monitoring_subscriber`. Daftar ini bukan pengganti screenshot RQT Graph. Image dasar tidak menyediakan GUI RQT secara otomatis; pada pengujian ulang 28 Desember, GUI berhasil dijalankan menggunakan layar virtual seperti bagian berikut.

## 5. RQT Graph melalui layar virtual

Tahapan berikut berdasarkan pengujian aktual 28 Desember 2026. RQT menggunakan data dummy agar data dikirim terus-menerus. Ketik `q` untuk menghentikan keyboard publisher sebelum menjalankan dummy publisher. Pastikan safety processor dan monitoring subscriber masih aktif; jangan menjalankan instans duplikat.

### A. Terminal Docker (prompt root)

```bash
ros2 run smart_cane dummy_publisher >/tmp/dummy.log 2>&1 &
sleep 5
ros2 node list
ros2 topic list
apt-get update && apt-get install -y ros-jazzy-rqt-graph xvfb xauth imagemagick xdotool
Xvfb :99 -screen 0 1600x1000x24 >/tmp/xvfb.log 2>&1 &
export DISPLAY=:99
export QT_X11_NO_MITSHM=1
sleep 2
ros2 run rqt_graph rqt_graph >/tmp/rqt_graph.log 2>&1 &
sleep 10
WIN=$(xdotool search --onlyvisible --name "Node Graph|rqt" | head -n 1)
xdotool windowsize "$WIN" 1600 1000
xdotool windowmove "$WIN" 0 0
sleep 2
```

Jika sudah menjalankan Xvfb atau RQT pada sesi tersebut, gunakan proses yang ada; jangan menjalankan ulang proses dengan display yang sama. Periksa `/tmp/xvfb.log` dan `/tmp/rqt_graph.log` jika jendela tidak ditemukan.

Pada konfigurasi layar yang digunakan saat retest, posisi berikut digunakan untuk memilih mode Nodes/Topics (all), refresh, kemudian menyesuaikan filter agar monitoring subscriber terlihat:

```bash
xdotool mousemove --window "$WIN" 130 44 click 1
xdotool key End Return
xdotool mousemove --window "$WIN" 24 44 click 1
sleep 5
import -window root /tmp/rqt_graph_retest.png
```

Jika monitoring subscriber masih tersembunyi, periksa `ros2 node list` dan `ros2 topic info /smart_cane/danger_level -v`. Pada pengujian ini, penyesuaian filter berikut berhasil:

```bash
xdotool mousemove --window "$WIN" 56 104 click 1
xdotool mousemove --window "$WIN" 160 104 click 1
xdotool mousemove --window "$WIN" 260 104 click 1
xdotool mousemove --window "$WIN" 24 44 click 1
sleep 5
import -window root /tmp/rqt_graph_retest.png
ls -lh /tmp/rqt_graph_retest.png
```

Koordinat klik bergantung pada layout/versi aplikasi dan kondisi checkbox awal; jangan mengulang toggle tanpa melihat hasil. Pada komputer dengan GUI, gunakan dropdown Nodes/Topics (all), sesuaikan filter dan refresh secara manual. Node `/rosout` dan node internal dapat muncul saat filter dinonaktifkan.

### B. Terminal bash Codespaces (di luar container)

Sebelum menghentikan container, buka terminal bash dari root repository. Untuk uji berikutnya, gunakan nama berbeda agar bukti retest 28 Desember tidak tertimpa.

```bash
mkdir -p docs/screenshots
docker cp smart-cane-ros2:/tmp/rqt_graph_retest.png docs/screenshots/rqt_graph_retest_baru.png
```

Buka gambar lewat Explorer Codespaces. Pastikan dummy publisher, safety processor, monitoring subscriber dan ketiga topic terlihat sebelum commit. Jangan menjalankan `docker cp` pada terminal `root@...` di dalam container.

![RQT Graph lengkap pada repo asli](docs/screenshots/rqt_graph_complete.png)

## 6. Alur komunikasi ROS2

```mermaid
flowchart TD
    A[Input keyboard] --> B[Keyboard Publisher]
    B --> C[Topic: distance dan water_detected]
    C --> D[Safety Processor]
    D --> E[Topic: danger_level]
    E --> F[Monitoring Subscriber]
    F --> G[Output terminal]
```

| Node | Peran | Topic |
| --- | --- | --- |
| `keyboard_publisher` | Menerima input manual dan memublikasikan data | `/smart_cane/distance`, `/smart_cane/water_detected` |
| `safety_processor` | Menerima data, mengklasifikasikan kondisi, dan mengirim hasil | Subscribe data jarak dan air; publish `/smart_cane/danger_level` |
| `monitoring_subscriber` | Menerima hasil dan menampilkan status pada terminal | `/smart_cane/danger_level` |

Keyboard publisher menggantikan dummy publisher sebagai sumber data selama pengujian ini. Keduanya tidak perlu dijalankan bersamaan. Status `CLEAR` hanya berarti tidak ada bahaya yang terdeteksi berdasarkan data uji, bukan jaminan keselamatan pengguna.

## 7. Bukti pengujian

- [Kode keyboard publisher](ros2_ws/tools/keyboard_publisher.py)
- [Log pengujian runtime awal](tests/evidence/keyboard_test.txt)
- [Log pengujian ulang 28 Desember — repo pendamping](https://github.com/NadiraAuliviaAzZahra/Smart-Assistive-Cane/blob/cdbb6a5/tests/evidence/keyboard_retest.txt)
- [RQT Graph lengkap — repo asli](docs/screenshots/rqt_graph_complete.png) · [RQT virtual — repo pendamping](https://github.com/NadiraAuliviaAzZahra/Smart-Assistive-Cane/blob/cdbb6a5/docs/screenshots/rqt_graph_retest.png)
- [Screenshot terminal keyboard](docs/screenshots/keyboard_test.png.jpeg)

![Hasil pengujian keyboard melalui terminal](docs/screenshots/keyboard_test.png.jpeg)

Pengujian awal pada repo asli dan pengujian ulang 28 Desember pada salinan pendamping (versi sebelum perbaikan jarak nol) berhasil membangun package dan menampilkan lima kategori status. RQT Graph lengkap mode dummy juga berhasil diperoleh pada pengujian ulang. Bukti ini menunjukkan komunikasi node ROS2 dengan input simulasi manual, bukan pengujian akurasi sensor atau aktuator fisik.

## 8. Troubleshooting

Tabel berikut memuat langkah pencegahan dan solusi jika pembaca menemui kendala. Tidak semua kendala di bawah terjadi pada pengujian awal.

| Kendala | Solusi |
| --- | --- |
| ROS2 belum tersedia pada laptop | Gunakan image ROS2 Jazzy melalui Docker di Codespaces. |
| Folder `/project` tidak dapat ditulisi | Salin source package ke workspace `/tmp/smart_cane_ws` sebelum build. |
| Package tidak ditemukan | Pastikan build berhasil, lalu jalankan `source install/setup.bash` di terminal yang akan menjalankan node. |
| Container dengan nama yang sama sudah ada | Periksa `docker ps -a`; gunakan kembali container yang sesuai atau hentikan container lama jika sudah tidak diperlukan. |
| Hasil subscriber belum terlihat | Periksa `/tmp/safety.log` dan `/tmp/monitor.log`; pastikan kedua node aktif dan input memakai format jarak serta status air. |
| Status `UNKNOWN` muncul ketika input berhenti | Status ini merupakan perilaku timeout yang diharapkan saat data tidak lagi diterima. |
| Docker tidak tersedia atau tidak aktif | Periksa `docker info` dan konfigurasi lingkungan Codespaces. |
| `docker: command not found` saat menyalin screenshot | Jalankan `docker cp` di terminal bash Codespaces, bukan terminal root container. |
| RQT kosong atau subscriber tersembunyi | Periksa node dan topic, perbesar jendela, sesuaikan mode/filter, refresh; lihat bagian 5. |

## 9. Mengakhiri pengujian

Ketik `q` pada keyboard publisher. Jika log perlu disimpan, sebelum keluar dari container gunakan terminal Codespaces di luar container:

```bash
mkdir -p tests/evidence
docker cp smart-cane-ros2:/tmp/monitor.log tests/evidence/keyboard_retest_baru.txt
```

Gunakan nama berbeda untuk setiap pengujian ulang agar bukti awal tetap terjaga. Jalankan perintah dari root repository di terminal Codespaces (bukan terminal container). Hentikan container setelah selesai (dari terminal Codespaces di luar container):

```bash
docker stop smart-cane-ros2
```

Hentikan Codespace melalui menu GitHub Codespaces ketika tidak digunakan untuk mengurangi pemakaian kuota. GitHub menyimpan file yang sudah di-commit dan di-push, bukan proses ROS2 yang sedang berjalan.

## 10. Referensi

- [Dokumentasi ROS2 Jazzy](https://docs.ros.org/en/jazzy/)
- [Dokumentasi Docker](https://docs.docker.com/)
- [Dokumentasi GitHub Codespaces](https://docs.github.com/en/codespaces)
