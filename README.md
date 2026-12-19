<p align="center">
  <img src="banner.png" alt="Smart Assistive Cane Banner" width="100%">
</p>

<h1 align="center">SMART ASSISTIVE CANE</h1>

<p align="center">
  <b>Pengembangan Tongkat Pintar sebagai Alat Bantu Mobilitas Tunanetra Berbasis ESP32 dan ROS2</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ROS2-Jazzy-22314E?style=for-the-badge&logo=ros&logoColor=white">
  <img src="https://img.shields.io/badge/ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/Arduino-00979D?style=for-the-badge&logo=arduino&logoColor=white">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Field-Medical_Robotics-00796B?style=flat-square">
  <img src="https://img.shields.io/badge/Category-Assistive_Technology-1565C0?style=flat-square">
  <img src="https://img.shields.io/badge/Status-In_Development-orange?style=flat-square">
</p>

---

## Tugas Besar Robotika Medis

**Dosen Pengampu:**  
Muhammad Wildan Gifari, S.T., M.Sc., Ph.D.

### Anggota Kelompok

| No. | Nama | NIM | Tanggung Jawab |
|:---:|---|:---:|---|
| 1 | Nadira Aulivia Az-Zahra | 123430071 | GitHub dan Dokumentasi |
| 2 | Akhmad Rasyid Alfarabi | 123430096 | Hardware dan Dashboard |
| 3 | Adelya Dwi Putri | 123430034 | ROS2 dan Integrasi Sistem |

---

## Daftar Isi

- [Deskripsi Proyek](#deskripsi-proyek)
- [Latar Belakang](#latar-belakang)
- [Rumusan Masalah](#rumusan-masalah)
- [Tujuan Proyek](#tujuan-proyek)
- [Manfaat Proyek](#manfaat-proyek)
- [Dokumentasi Prototipe](#dokumentasi-prototipe)
- [Fitur Utama](#fitur-utama)
- [Arsitektur Sistem](#arsitektur-sistem)
- [Prinsip Kerja](#prinsip-kerja)
- [Komponen Sistem](#komponen-sistem)
- [Teknologi Pengembangan](#teknologi-pengembangan)
- [Komunikasi Data](#komunikasi-data)
- [ROS2 Topics](#ros2-topics)
- [Klasifikasi Kondisi](#klasifikasi-kondisi)
- [Dashboard Monitoring](#dashboard-monitoring)
- [Pengujian Sistem](#pengujian-sistem)
- [Keterbatasan Sistem](#keterbatasan-sistem)
- [Status Pengembangan](#status-pengembangan)
- [Kontribusi Anggota](#kontribusi-anggota)
- [Referensi](#referensi)

---

## Deskripsi Proyek

Smart Assistive Cane merupakan pengembangan teknologi asistif yang dirancang untuk membantu mobilitas penyandang disabilitas netra melalui sistem deteksi rintangan dan genangan air.

Proyek ini merupakan pengembangan dari prototipe tongkat adaptif berbasis Arduino Nano dengan rancangan penggunaan ESP32, Robot Operating System 2 (ROS2), dan dashboard monitoring.

Sistem dirancang untuk memberikan peringatan melalui buzzer dan motor getar, serta menyediakan informasi kondisi lingkungan melalui dashboard monitoring secara real-time.

Proyek ini berada dalam lingkup assistive robotics dan assistive technology sebagai bagian dari pengembangan teknologi robotika medis.

## Latar Belakang

Penyandang disabilitas netra menghadapi berbagai tantangan dalam melakukan mobilitas secara mandiri, terutama ketika berada di lingkungan yang memiliki rintangan dan kondisi permukaan yang tidak menentu.

Tongkat konvensional membantu pengguna mengenali kondisi lingkungan melalui kontak fisik. Namun, terdapat kebutuhan untuk memperoleh informasi tambahan mengenai keberadaan rintangan dan genangan air.

Smart Assistive Cane dirancang sebagai pengembangan alat bantu mobilitas dengan memanfaatkan sensor, mikrokontroler, aktuator, dan sistem komunikasi data.

Integrasi ESP32 dan ROS2 diusulkan untuk mendukung pengolahan data sensor secara modular serta menyediakan informasi kondisi lingkungan melalui dashboard monitoring.

## Rumusan Masalah

1. Bagaimana merancang tongkat pintar yang dapat mendeteksi rintangan dan genangan air?
2. Bagaimana memberikan peringatan melalui suara dan getaran?
3. Bagaimana mengintegrasikan data sensor ESP32 dengan ROS2?
4. Bagaimana menampilkan informasi sensor melalui dashboard monitoring secara real-time?

## Tujuan Proyek

1. Mengembangkan alat bantu mobilitas berbasis teknologi asistif.
2. Mendeteksi rintangan menggunakan sensor ultrasonik.
3. Mendeteksi keberadaan genangan air menggunakan sensor air.
4. Memberikan peringatan melalui buzzer dan motor getar.
5. Mengintegrasikan data sensor dengan ROS2.
6. Mengembangkan dashboard monitoring untuk visualisasi data sensor.

## Manfaat Proyek

- Mendukung pengembangan teknologi asistif bagi penyandang disabilitas netra.
- Memberikan informasi tambahan mengenai kondisi lingkungan.
- Menerapkan konsep sensor, aktuator, dan sistem kontrol dalam robotika medis.
- Mempelajari integrasi mikrokontroler dengan ROS2.
- Mendukung pengembangan sistem monitoring berbasis website.

---

## Dokumentasi Prototipe

<p align="center">
  <img src="prototype.png" alt="Visualisasi Prototipe Smart Assistive Cane" width="300">
</p>

<p align="center">
  <em>Visualisasi prototipe awal Smart Assistive Cane</em>
</p>

Prototipe awal dikembangkan menggunakan Arduino Nano, sensor ultrasonik, sensor air, buzzer, dan motor getar.

Pengembangan pada proyek ini dirancang menggunakan ESP32 dan integrasi ROS2 tanpa menghilangkan fungsi utama tongkat sebagai alat bantu mobilitas.

Gambar telah disunting untuk kebutuhan visual presentasi. Gambar tersebut bukan bukti bahwa integrasi ESP32 dan ROS2 telah berhasil dilakukan.

---

## Fitur Utama

| Fitur | Deskripsi |
|---|---|
| Obstacle Detection | Mendeteksi jarak objek menggunakan sensor ultrasonik |
| Water Detection | Mendeteksi keberadaan genangan air |
| Audio Alert | Memberikan peringatan melalui buzzer |
| Vibration Alert | Memberikan peringatan melalui motor getar |
| Safety Classification | Mengklasifikasikan kondisi berdasarkan data sensor |
| ROS2 Integration | Mengirim dan mengolah data sensor melalui ROS2 |
| Real-Time Monitoring | Menampilkan data sensor melalui dashboard |
| Demo Mode | Menguji sistem monitoring menggunakan data simulasi |

Fitur-fitur tersebut merupakan target pengembangan sistem.

## Arsitektur Sistem

```mermaid
flowchart TD
    A[Sensor Ultrasonik] --> C[ESP32]
    B[Sensor Air] --> C
    C --> D[Buzzer]
    C --> E[Motor Getar]
    C -->|USB Serial| F[ROS2 Sensor Publisher]
    F --> G[Safety Processor]
    F --> H[Monitoring Subscriber]
    G --> H
    F --> I[Rosbridge WebSocket]
    G --> I
    I --> J[Website Dashboard]
```

Arsitektur di atas merupakan rancangan pengembangan sistem berbasis ESP32 dan ROS2.

Peringatan lokal melalui buzzer dan motor getar dirancang agar tetap berfungsi tanpa bergantung pada koneksi dashboard.

## Prinsip Kerja

1. Sensor ultrasonik membaca jarak objek di depan tongkat.
2. Sensor air mendeteksi keberadaan air pada area sensor.
3. ESP32 membaca dan mengolah data sensor.
4. Buzzer dan motor getar memberikan peringatan berdasarkan kondisi yang terdeteksi.
5. ESP32 mengirimkan data melalui komunikasi USB Serial.
6. ROS2 menerima dan memublikasikan data sensor.
7. Safety processor menentukan klasifikasi kondisi.
8. Rosbridge menghubungkan ROS2 dengan website dashboard.
9. Dashboard menampilkan informasi sensor dan riwayat deteksi.

## Flowchart Sistem

```mermaid
flowchart TD
    A([Mulai]) --> B[Inisialisasi Sistem]
    B --> C[Baca Sensor Jarak dan Air]
    C --> D{Data Valid?}
    D -->|Tidak| E[Status UNKNOWN]
    D -->|Ya| F{Jarak <= 50 cm?}
    F -->|Ya| G{Air Terdeteksi?}
    F -->|Tidak| H{Air Terdeteksi?}
    G -->|Ya| I[OBSTACLE_AND_WATER]
    G -->|Tidak| J[OBSTACLE]
    H -->|Ya| K[WATER]
    H -->|Tidak| L[CLEAR]
    I --> M[Aktifkan Peringatan]
    J --> M
    K --> M
    L --> N[Nonaktifkan Peringatan Bahaya]
    E --> O[Indikasi Gangguan Sensor]
    M --> P[Kirim Data ke ROS2]
    N --> P
    O --> P
    P --> Q[Perbarui Dashboard]
    Q --> C
```

---

## Komponen Sistem

| No. | Komponen | Fungsi | Status |
|:---:|---|---|---|
| 1 | Arduino Nano | Mikrokontroler prototipe awal | Prototipe awal |
| 2 | ESP32 | Mikrokontroler pengembangan | Rancangan |
| 3 | Sensor Ultrasonik | Mengukur jarak objek | Prototipe awal |
| 4 | Sensor Air | Mendeteksi keberadaan air | Prototipe awal |
| 5 | Buzzer | Memberikan peringatan suara | Prototipe awal |
| 6 | Motor Getar | Memberikan peringatan getaran | Prototipe awal |
| 7 | Baterai | Sumber daya | Prototipe awal |
| 8 | Enclosure | Melindungi komponen elektronik | Prototipe awal |
| 9 | Tongkat | Struktur utama alat | Prototipe awal |
| 10 | Laptop atau PC | Menjalankan ROS2 dan monitoring | Rancangan |

Konfigurasi pin, tipe sensor, driver aktuator, dan sumber daya ESP32 akan disesuaikan berdasarkan rancangan hardware serta hasil verifikasi komponen.

## Teknologi Pengembangan

| Teknologi | Fungsi |
|---|---|
| ESP32 | Pemrosesan data sensor dan kontrol aktuator |
| ROS2 Jazzy | Middleware komunikasi robotika |
| Python | Pemrograman node ROS2 |
| Arduino IDE | Pemrograman mikrokontroler |
| PySerial | Komunikasi USB Serial |
| HTML | Struktur website dashboard |
| CSS | Desain antarmuka dashboard |
| JavaScript | Pengolahan dan visualisasi data |
| Rosbridge | Integrasi ROS2 dengan website |
| GitHub | Pengelolaan source code dan dokumentasi |

---

## Komunikasi Data

Komunikasi antara ESP32 dan ROS2 dirancang menggunakan USB Serial dengan format JSON per baris.

**Baud rate:** 115200

**Contoh format data:**

```json
{
  "distance": 25.5,
  "water_detected": true
}
```

| Parameter | Tipe Data | Keterangan |
|---|---|---|
| distance | Float | Jarak objek dalam sentimeter |
| water_detected | Boolean | Status keberadaan air |

Data di atas merupakan contoh format komunikasi, bukan hasil pengukuran aktual.

## ROS2 Topics

| Topic | Message Type | Fungsi |
|---|---|---|
| `/smart_cane/distance` | `std_msgs/msg/Float32` | Data jarak objek |
| `/smart_cane/water_detected` | `std_msgs/msg/Bool` | Status deteksi air |
| `/smart_cane/danger_level` | `std_msgs/msg/String` | Klasifikasi kondisi |

## Klasifikasi Kondisi

| Status | Kondisi |
|---|---|
| CLEAR | Tidak ada bahaya terdeteksi oleh sensor |
| OBSTACLE | Jarak objek kurang dari atau sama dengan 50 cm |
| WATER | Genangan air terdeteksi |
| OBSTACLE_AND_WATER | Rintangan dan genangan air terdeteksi bersamaan |
| UNKNOWN | Data tidak valid atau koneksi terputus |

Ambang jarak 50 cm merupakan parameter awal demonstrasi yang dapat disesuaikan berdasarkan hasil pengujian.

Status CLEAR tidak menjamin bahwa seluruh lingkungan bebas dari bahaya.

---

## Dashboard Monitoring

Dashboard dirancang menggunakan HTML, CSS, dan JavaScript untuk menampilkan informasi sensor secara real-time.

### Fitur Dashboard

- Indikator jarak objek.
- Status deteksi genangan air.
- Indikator klasifikasi kondisi.
- Grafik perubahan jarak.
- Riwayat deteksi.
- Status koneksi ROS2.
- Mode Demo.
- Mode Live ROS2.
- Ekspor riwayat data.

### Koneksi WebSocket

```text
ws://localhost:9090
```

Mode Demo digunakan untuk pengujian antarmuka menggunakan data simulasi, sedangkan mode Live ROS2 dirancang untuk menerima data dari sistem ROS2.

Data simulasi akan dibedakan dari data pengujian hardware.

Dokumentasi dan source code dashboard akan ditambahkan setelah tahap pengembangan selesai.

---

## Pengujian Sistem

Pengujian direncanakan untuk memeriksa fungsi sensor, aktuator, komunikasi data, node ROS2, dan dashboard monitoring.

| No. | Skenario Pengujian | Hasil yang Diharapkan | Status |
|:---:|---|---|---|
| 1 | Tidak ada rintangan dan air | CLEAR | Belum diuji |
| 2 | Rintangan terdeteksi | OBSTACLE | Belum diuji |
| 3 | Air terdeteksi | WATER | Belum diuji |
| 4 | Rintangan dan air terdeteksi | OBSTACLE_AND_WATER | Belum diuji |
| 5 | Data sensor tidak valid | UNKNOWN | Belum diuji |
| 6 | Komunikasi serial | Data diterima ROS2 | Belum diuji |
| 7 | Publisher dan subscriber | Topic dapat diterima | Belum diuji |
| 8 | Dashboard Demo | Data simulasi tampil | Belum diuji |
| 9 | Dashboard Live | Data ROS2 tampil | Belum diuji |
| 10 | Koneksi terputus | Status gangguan ditampilkan | Belum diuji |

Tabel akan diperbarui berdasarkan hasil pengujian aktual pada sistem pengembangan ESP32 dan ROS2.

## Keterbatasan Sistem

- Jangkauan deteksi dipengaruhi oleh karakteristik sensor dan kondisi lingkungan.
- Sensor ultrasonik tidak dapat menjamin seluruh jenis rintangan terdeteksi.
- Sensor air hanya mendeteksi air pada area yang dapat dijangkau sensor.
- Koneksi dashboard bergantung pada komunikasi data dengan ROS2.
- Akurasi dan keandalan sistem pengembangan masih memerlukan pengujian.
- Sistem merupakan prototipe akademis dan bukan pengganti alat bantu mobilitas standar yang telah teruji.

---

## Status Pengembangan

- [x] Prototipe awal tersedia
- [x] Repository GitHub dibuat
- [x] Dokumentasi awal proyek
- [x] Banner proyek
- [ ] Finalisasi rancangan ESP32
- [ ] Pemrograman mikrokontroler
- [ ] Pengembangan ROS2
- [ ] Pengembangan dashboard
- [ ] Integrasi hardware dan software
- [ ] Pengujian sistem
- [ ] Finalisasi dokumentasi

## Kontribusi Anggota

### Nadira Aulivia Az-Zahra

- Pengelolaan repository GitHub.
- Pembuatan banner dan README.
- Dokumentasi teknis.
- Diagram blok dan flowchart.
- Dokumentasi pengujian.
- Finalisasi repository.

### Akhmad Rasyid Alfarabi

- Analisis hardware.
- Rancangan ESP32.
- Skematik rangkaian.
- Pemrograman mikrokontroler.
- Pengembangan dashboard.
- Pengujian hardware dan dashboard.

### Adelya Dwi Putri

- Instalasi dan konfigurasi ROS2.
- Pengembangan publisher dan subscriber.
- Pengolahan data sensor.
- Klasifikasi kondisi bahaya.
- Komunikasi serial.
- Konfigurasi rosbridge.
- Integrasi dan pengujian ROS2.

Daftar tersebut merupakan pembagian tanggung jawab pengembangan. Kontribusi aktual akan diperbarui setelah pekerjaan selesai.

## Referensi

1. [ROS2 Jazzy Documentation](https://docs.ros.org/en/jazzy/)
2. [Espressif ESP32 Documentation](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/)
3. [Arduino Documentation](https://docs.arduino.cc/)
4. [Rosbridge Suite](https://github.com/RobotWebTools/rosbridge_suite)
5. [ROSLIB.js](https://github.com/RobotWebTools/roslibjs)
6. [PySerial Documentation](https://pyserial.readthedocs.io/)
7. Dokumen proyek sebelumnya: Design Thinking Tongkat Adaptif Tunanetra.

---

<p align="center">
  <b>SMART ASSISTIVE CANE</b><br>
  Assistive Robotics and Medical Technology<br>
  Medical Robotics Final Project
</p>

<p align="center">
  Developed by Nadira Aulivia Az-Zahra, Akhmad Rasyid Alfarabi, and Adelya Dwi Putri.
</p>
