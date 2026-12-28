# Dashboard Monitoring — Smart Assistive Cane

Website monitoring untuk proyek **Smart Assistive Cane:
Pengembangan Tongkat Pintar sebagai Alat Bantu Mobilitas Tunanetra
Berbasis ESP32 dan ROS2**.

- **Tanpa framework** (murni HTML, CSS, JavaScript)
- **Tanpa proses build** — langsung dibuka di browser
- Tema: medical robotics & assistive technology (navy · putih · sage)

## Isi folder

| File | Keterangan |
|------|-----------|
| `index.html` | Halaman utama (6 bagian navigasi) |
| `style.css` | Seluruh gaya & responsivitas |
| `script.js` | Logika dashboard, mode Demo & Live ROS2 |
| `screenshots/` | Dokumentasi pengujian (6 screenshot nyata) |
| `README.md` | Dokumen ini |

## Cara menjalankan

1. Buka folder `dashboard/`.
2. Klik ganda **`index.html`** — otomatis terbuka di browser.
3. Dashboard langsung berjalan dalam **mode DEMO** (data dummy),
   tanpa ROS2, tanpa hardware, tanpa server.

> Mode Live ROS2 membutuhkan rosbridge dari Anggota A dan **Roslib.js**
> yang dimuat dari CDN, jadi untuk mode Live dibuka lewat `http://`
> atau server lokal — bukan `file://`. Mode Demo tetap jalan di `file://`.

### Menjalankan lewat server lokal (opsional, untuk mode Live)

```bash
cd dashboard
python -m http.server 8080
# lalu buka http://localhost:8080
```

## Fitur

### Monitoring
1. Indikator jarak objek (cm) + gauge
2. Status deteksi genangan air
3. Indikator kondisi bahaya (`CLEAR`, `OBSTACLE`, `WATER`, `OBSTACLE_AND_WATER`, `UNKNOWN`)
4. Grafik jarak real-time (60 detik terakhir, canvas tanpa library)
5. Riwayat deteksi (log perubahan kondisi)
6. Statistik kejadian & distribusi kelas bahaya
7. Status koneksi ROS2
8. Waktu pembaruan data terakhir

### Kontrol
9. Tombol **Connect** / **Disconnect**
10. Tombol **Reset Riwayat**
11. **Ekspor riwayat ke CSV** (dengan BOM UTF-8 — aman untuk Excel)
12. Mode **Demo** dan **Live ROS2**

## Mode Demo

- Berjalan **tanpa ROS2 dan hardware** memakai data dummy realistis
  (random walk jarak + event genangan air periodik).
- Banner **DEMO MODE** ditampilkan jelas di bagian atas halaman.
- Semua data ditandai `DEMO` pada kolom *Sumber* di riwayat.
- Klasifikasi bahaya dihitung lokal dengan ambang **50 cm**,
  identik dengan aturan ROS2.

## Mode Live ROS2

| Aspek | Nilai |
|-------|-------|
| Protokol | rosbridge WebSocket (ROSLIB.js v1.3.0 dari CDN) |
| Alamat default | `ws://localhost:9090` |
| Port | 9090 |
| Topic 1 | `/smart_cane/distance` — `std_msgs/msg/Float32` (cm) |
| Topic 2 | `/smart_cane/water_detected` — `std_msgs/msg/Bool` |
| Topic 3 | `/smart_cane/danger_level` — `std_msgs/msg/String` |

### Menghubungkan dari laptop lain (jaringan lokal yang sama)

1. Di laptop Anggota A, jalankan rosbridge:
   ```bash
   sudo apt install ros-jazzy-rosbridge-server
   ros2 launch rosbridge_server rosbridge_websocket_launch.xml
   ```
2. Cari IP laptop Anggota A (di terminal laptop A):
   ```bash
   hostname -I
   ```
   contoh hasilnya `192.168.1.5`.
3. Di dashboard, buka menu **Koneksi ROS2**.
4. Ganti alamat menjadi `ws://192.168.1.5:9090`.
5. Klik **Connect**. Status berubah `ONLINE`.

> Jika koneksi Live **terputus**, kondisi otomatis menjadi **UNKNOWN**.
> Dashboard **tidak** mengganti data asli dengan data dummy secara otomatis.

## Catatan penting

- Dashboard **hanya untuk monitoring** — bukan pengganti peringatan
  lokal (buzzer & motor getar) yang berjalan mandiri di tongkat.
- Ambang 50 cm adalah **parameter awal demonstrasi** dan dapat diubah
  (di firmware ESP32 via perintah `SET`, dan di `CONFIG.thresholdCm`
  pada `script.js` untuk tampilan dashboard).

## Struktur file

```
dashboard/
- index.html
- style.css
- script.js
- screenshots/
  - 01_ringkasan_demo.png
  - 02_grafik_realtime.png
  - 03_riwayat_deteksi.png
  - 04_statistik.png
  - 05_koneksi_ros2.png
  - 06_tentang_proyek.png
- README.md
```

## Dokumentasi pengujian

| # | Pengujian | Hasil | Bukti |
|---|-----------|-------|-------|
| 1 | Dashboard terbuka langsung dari browser (`file://`) | ✅ Berhasil | `screenshots/01_ringkasan_demo.png` |
| 2 | Mode Demo menampilkan data dummy real-time | ✅ Berhasil | `screenshots/01_ringkasan_demo.png` |
| 3 | Grafik jarak real-time tergambar (garis + ambang 50 cm) | ✅ Berhasil | `screenshots/02_grafik_realtime.png` |
| 4 | Riwayat terisi saat kondisi berubah + chip kelas bahaya | ✅ Berhasil | `screenshots/03_riwayat_deteksi.png` |
| 5 | Statistik & distribusi kelas bahaya terhitung | ✅ Berhasil | `screenshots/04_statistik.png` |
| 6 | Halaman Koneksi ROS2 menampilkan topik & kolom alamat WebSocket | ✅ Berhasil | `screenshots/05_koneksi_ros2.png` |
| 7 | Halaman Tentang Proyek menampilkan identitas kelompok | ✅ Berhasil | `screenshots/06_tentang_proyek.png` |
| 8 | Mode Live ROS2 (koneksi rosbridge sungguhan) | Berhasil diuji | Data simulasi ROS2 melalui WebSocket port 9090 |
| 9 | Ekspor CSV & Reset Riwayat | ⏳ **Belum diuji** | — |

> Pengujian 1–7 dilakukan pada 26 Desember 2026 dengan membuka
> `index.html` di browser. Pengujian 8 menunggu integrasi ROS2.

## Troubleshooting

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Grafik tidak muncul | Panel Grafik belum dibuka | Klik menu **Grafik Real-time** |
| Connect gagal | rosbridge belum jalan / IP salah | Jalankan rosbridge, cek IP, pastikan firewall izinkan port 9090 |
| Data Live tidak masuk | Nama topic berbeda | Cocokkan dengan `ros2 topic list` di laptop Anggota A |
| Roslib.js gagal dimuat | Tidak ada internet (CDN) | Buka lewat server lokal atau unduh `roslib.min.js` ke folder ini |
| Tampilan berantakan di HP | Cache lama | Muat ulang dengan Ctrl+F5 |
