<p align="center">
  <img src="docs/readme-assets/hero.png" alt="Smart Assistive Cane — Medical Robotics Final Project 2026" width="100%">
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
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white">
  <img src="https://img.shields.io/badge/GitHub-Codespaces-181717?style=for-the-badge&logo=github&logoColor=white">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Field-Medical_Robotics-00796B?style=flat-square">
  <img src="https://img.shields.io/badge/Category-Assistive_Technology-1565C0?style=flat-square">
  <img src="https://img.shields.io/badge/Status-Prototype_Testing-orange?style=flat-square">
</p>

<p align="center">
  <a href="installation_guide.md"><img src="docs/readme-assets/nav-install.png" alt="Instalasi ROS2: Workspace, build, dan node" width="47%"></a>
  <a href="docker_codespaces_guide.md"><img src="docs/readme-assets/nav-docker.png" alt="Docker & Codespaces: Alternatif runtime berbasis cloud" width="47%"></a>
  <br>
  <a href="system_architecture.md"><img src="docs/readme-assets/nav-architecture.png" alt="Arsitektur Sistem: Node, topic, dan komunikasi" width="47%"></a>
  <a href="dashboard/README.md"><img src="docs/readme-assets/nav-dashboard.png" alt="Dashboard Monitoring: Mode Demo dan Live ROS2" width="47%"></a>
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
- [Panduan Instalasi dan Penggunaan](#panduan-instalasi-dan-penggunaan)
- [Pengujian Sistem](#pengujian-sistem)
- [Kendala dan Troubleshooting](#kendala-dan-troubleshooting)
- [Keterbatasan Sistem](#keterbatasan-sistem)
- [Timeline Proyek](#timeline-proyek)
- [Status Pengembangan](#status-pengembangan)
- [Kontribusi Anggota](#kontribusi-anggota)
- [Referensi](#referensi)

---

<p align="center"><img src="docs/readme-assets/section-project.png" alt="01 — PROJECT OVERVIEW" width="100%"></p>

## Deskripsi Proyek

Smart Assistive Cane merupakan pengembangan teknologi asistif yang dirancang untuk membantu mobilitas penyandang disabilitas netra melalui sistem deteksi rintangan dan genangan air.

Proyek ini merupakan pengembangan dari prototipe tongkat adaptif berbasis Arduino Nano dengan rancangan penggunaan ESP32, Robot Operating System 2 (ROS2), dan dashboard monitoring.

Sistem dirancang untuk memberikan peringatan melalui buzzer dan motor getar, serta menyediakan informasi kondisi lingkungan melalui dashboard monitoring secara real-time.

Proyek ini menerapkan konsep robotika asistif dan teknologi bantu dalam konteks teknik biomedis. Implementasi ROS2 dan dashboard telah tersedia; prototipe fisik sebelumnya berbasis Arduino Nano, sedangkan migrasi ESP32 belum diuji pada perangkat fisik. Pengembangan ini menunjukkan tren integrasi sensor, middleware modular, dan antarmuka web pada teknologi asistif (CPMK 10.2).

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

<p align="center"><img src="banner.png" alt="Ilustrasi konsep Smart Assistive Cane" width="100%"></p>

<p align="center">
  <img src="prototype.png" alt="Visualisasi Prototipe Smart Assistive Cane" width="300">
</p>

<p align="center">
  <em>Visualisasi prototipe awal Smart Assistive Cane</em>
</p>

Prototipe awal dikembangkan menggunakan Arduino Nano, sensor ultrasonik, sensor air, buzzer, dan motor getar.

Pengembangan pada proyek ini dirancang menggunakan ESP32 dan integrasi ROS2 tanpa menghilangkan fungsi utama tongkat sebagai alat bantu mobilitas.

Banner dan visualisasi prototipe telah disunting dengan bantuan AI untuk kebutuhan visual presentasi. Gambar tersebut bukan bukti bahwa integrasi ESP32 dan ROS2 telah berhasil dilakukan.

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

<p align="center"><img src="docs/readme-assets/section-architecture.png" alt="02 — SYSTEM ARCHITECTURE" width="100%"></p>

## Arsitektur Sistem

```mermaid
flowchart LR
    U[Sensor ultrasonik dan air] --> E[ESP32]
    E --> L[Buzzer dan motor getar]
    E -->|USB Serial| P[Sensor publisher]
    D[Dummy publisher] --> T[Topic jarak dan air]
    K[Keyboard publisher] --> T
    P --> T
    T --> S[Safety processor]
    S --> H[Topic danger level]
    H --> M[Monitoring subscriber]
    M --> O[Terminal / layar]
    T --> R[Rosbridge]
    H --> R
    R --> W[Dashboard web]
    classDef hardware fill:#E0F2F1,stroke:#087F8C,color:#102D50,stroke-width:1.5px;
    classDef input fill:#E3EEFB,stroke:#174A7E,color:#102D50,stroke-width:1.5px;
    classDef topic fill:#EAEAFB,stroke:#5267AA,color:#24284B,stroke-width:1.5px;
    classDef output fill:#E1F3E9,stroke:#29846A,color:#123E30,stroke-width:1.5px;
    class U,E,L hardware;
    class P,D,K input;
    class T,H topic;
    class S,M,O,R,W output;
```

Publisher serial, dummy, dan keyboard merupakan pilihan alternatif, bukan dijalankan bersamaan. Monitoring subscriber menampilkan status ke terminal sebagai output layar. Peringatan lokal tidak bergantung pada ROS2/dashboard. Integrasi dashboard LIVE melalui rosbridge sudah diuji menggunakan data simulasi ROS2; jalur ESP32 fisik belum diuji.

[Lihat diagram blok](block_diagram.md) · [Arsitektur teknis](system_architecture.md)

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
    classDef process fill:#E3EEFB,stroke:#174A7E,color:#102D50;
    classDef decision fill:#EAEAFB,stroke:#5267AA,color:#24284B;
    classDef danger fill:#FBE8E3,stroke:#B4533A,color:#64251C;
    classDef water fill:#DFF3F7,stroke:#087F8C,color:#104C59;
    classDef clear fill:#E1F3E9,stroke:#29846A,color:#123E30;
    classDef unknown fill:#F0F1F3,stroke:#637083,color:#28323E;
    class A,B,C,P,Q process;
    class D,F,G,H decision;
    class I,J,M danger;
    class K water;
    class L,N clear;
    class E,O unknown;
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

<p align="center"><img src="docs/readme-assets/section-data.png" alt="03 — DATA & ROS2 TOPICS" width="100%"></p>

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

<p align="center"><img src="docs/readme-assets/section-dashboard.png" alt="04 — MONITORING INTERFACE" width="100%"></p>

## Dashboard Monitoring

Dashboard HTML/CSS/JavaScript tersedia dalam mode Demo dan Live ROS2. Mode Demo menggunakan data sintetis; Live membutuhkan rosbridge pada port 9090. Koneksi LIVE melalui rosbridge telah diuji menggunakan data simulasi ROS2, bukan sensor ESP32 fisik.

![Dashboard Demo](dashboard/screenshots/01_ringkasan_demo.png)

[Source code dan cara membuka dashboard](dashboard/README.md) · [Grafik](dashboard/screenshots/02_grafik_realtime.png) · [Riwayat](dashboard/screenshots/03_riwayat_deteksi.png) · [Statistik](dashboard/screenshots/04_statistik.png)

<p align="center"><img src="docs/readme-assets/section-installation.png" alt="05 — INSTALLATION & EXECUTION" width="100%"></p>

## Panduan Instalasi dan Penggunaan

> [!TIP]
> Belum memiliki ROS2 di laptop? Ikuti [panduan Docker dan GitHub Codespaces](docker_codespaces_guide.md).

| Dokumen | Isi |
|---|---|
| [Panduan instalasi lengkap](installation_guide.md) | Instalasi ROS2, workspace, pembuatan package, build dan menjalankan node |
| [Docker dan GitHub Codespaces](docker_codespaces_guide.md) | Alternatif runtime ROS2 berbasis cloud, keyboard dan RQT virtual |
| [Timeline proyek](docs/timeline.md) | Riwayat dan rencana finalisasi |
| [Hardware](hardware/README.md) | Firmware, skematik, konfigurasi pin, pemasangan |
| [ROS2 workspace](ros2_ws/README.md) | Empat node, launch file, serial virtual dan rosbridge |
| [Panduan pengguna](user_guide.md) | Pengoperasian dan interpretasi status |
| [Flowchart](flowchart.md) | Rancangan algoritma |
| [Project overview](docs/project_overview.md) | Latar belakang dan lingkup pengembangan |

<p align="center"><img src="docs/readme-assets/section-testing.png" alt="06 — TESTING & VALIDATION" width="100%"></p>

## Pengujian Sistem

### Pengujian ROS2 dengan input keyboard

Keyboard publisher berada di `ros2_ws/tools/keyboard_publisher.py`, di luar executable package utama. Program menggunakan `rclpy` dan `std_msgs` (`Float32`, `Bool`) sehingga tetap merupakan node ROS2 meskipun dijalankan dengan `python3`, bukan `ros2 run` (belum terdaftar pada `console_scripts` di `setup.py`). Gunakan sebagai pengganti dummy publisher. Lihat [panduan Docker](docker_codespaces_guide.md).

Demonstrasi tambahan menggunakan ROS2 Jazzy di GitHub Codespaces melalui Docker. Package `smart_cane` berhasil dibangun (`1 package finished`). Input jarak (cm) dan status air (0/1) dimasukkan melalui keyboard; node `keyboard_publisher` menerbitkan kedua topic sensor, `safety_processor` mengklasifikasikan data, dan `monitoring_subscriber` menampilkan status di terminal.

| Input keyboard | Status yang diharapkan |
|---|---|
| `150 0` | CLEAR |
| `30 0` | OBSTACLE |
| `100 1` | WATER |
| `25 1` | OBSTACLE_AND_WATER |
| Data berhenti diperbarui | UNKNOWN |

Kelima kategori status ditemukan dalam log subscriber yang tersimpan. Screenshot di bawah menampilkan ringkasan kategori unik dari log, bukan pengukuran sensor fisik.

![Ringkasan log pengujian keyboard](docs/screenshots/keyboard_test.png.jpeg)

[Source code keyboard](ros2_ws/tools/keyboard_publisher.py) · [Log pengujian aktual](tests/evidence/keyboard_test.txt) · [Panduan menjalankan keyboard](installation_guide.md#demonstrasi-input-keyboard)

### Struktur package ROS2 (tree)

![Tree package ROS2](docs/screenshots/package_structure.png)

### RQT Graph

![RQT Graph saat demonstrasi](docs/screenshots/rqt_graph_complete.png)

Graph memperlihatkan aliran data antara dummy publisher, safety processor, monitoring subscriber, dan ketiga topic ROS2.

### Output subscriber dan serial virtual

![Terminal monitoring subscriber](docs/screenshots/classification_test.png)

[Pengujian serial virtual](docs/screenshots/serial_test.png) · [Daftar node dan rosbridge](docs/screenshots/launch_rosbridge.png)

| Evaluasi | Hasil / status |
|---|---|
| ROS2 dummy dan serial virtual | Terdokumentasi oleh Adel |
| ROS2 keyboard dan terminal | Kelima kategori status ditemukan dalam log runtime |
| Dashboard Demo | Terdokumentasi oleh Rasyid |
| Fungsi klasifikasi Python dengan mock | 11/11 skenario sesuai setelah perbaikan validasi jarak nol |
| Callback dashboard dengan mock | 6/6 skenario sesuai |
| Dashboard LIVE ROS2 | Berhasil diuji menggunakan data simulasi |
| ESP32 fisik | Belum diuji |

Pengujian mock bukan pengujian ROS2 runtime, akurasi sensor, rendering browser atau koneksi WebSocket nyata.

[Hasil pengujian lengkap](test_results.md) · [Pengujian integrasi](tests/integration_test.md) · [Template](tests/testing_template.md)

### Pengujian Dashboard LIVE ROS2

![Monitoring dashboard LIVE ROS2](docs/screenshots/dashboard_live_monitoring.png)

Dashboard berhasil menerima data simulasi ROS2 melalui rosbridge WebSocket pada port 9090. Pengujian ini belum menggunakan ESP32 fisik.

[Koneksi LIVE](docs/screenshots/dashboard_live_connection.png) · [Tanpa data sensor](docs/screenshots/dashboard_sensor_timeout.png) · [Koneksi terputus](docs/screenshots/dashboard_disconnected.png)

<p align="center"><img src="docs/readme-assets/section-troubleshooting.png" alt="07 — TROUBLESHOOTING" width="100%"></p>

## Kendala dan Troubleshooting

Temuan terdokumentasi meliputi ketidakstabilan sensor prototipe awal, peringatan node duplikat, dan validasi jarak nol yang telah diperbaiki serta diuji ulang.

[Lihat tabel kendala, penanganan dan status](docs/troubleshooting.md)

## Keterbatasan Sistem

- Jangkauan deteksi dipengaruhi oleh karakteristik sensor dan kondisi lingkungan.
- Sensor ultrasonik tidak dapat menjamin seluruh jenis rintangan terdeteksi.
- Sensor air hanya mendeteksi air pada area yang dapat dijangkau sensor.
- Koneksi dashboard bergantung pada komunikasi data dengan ROS2.
- Akurasi dan keandalan sistem pengembangan masih memerlukan pengujian.
- Sistem merupakan prototipe akademis dan bukan pengganti alat bantu mobilitas standar yang telah teruji.

---

<p align="center"><img src="docs/readme-assets/section-timeline.png" alt="08 — DEVELOPMENT PROGRESS" width="100%"></p>

## Timeline Proyek

Lihat [timeline proyek](docs/timeline.md).

## Status Pengembangan

- [x] Prototipe awal Arduino Nano tersedia
- [x] Repository, dokumentasi, banner dan diagram
- [x] Rancangan ESP32, firmware dan skematik tersedia
- [x] Package dan program node ROS2 tersedia
- [x] Bukti serial virtual, output subscriber dan RQT Graph lengkap
- [x] Dashboard dan dokumentasi Demo tersedia
- [x] Pengujian fungsi tambahan dengan mock
- [x] Demonstrasi ROS2 dengan input keyboard dan output terminal
- [x] Panduan Docker dan Codespaces, termasuk RQT virtual
- [ ] Verifikasi node duplikat
- [x] Perbaikan validasi jarak nol dan uji ulang
- [x] Pengujian dashboard LIVE dengan data simulasi ROS2
- [ ] Pengujian integrasi ESP32 fisik
- [ ] Verifikasi akses repository bagi dosen

<p align="center"><img src="docs/readme-assets/section-team.png" alt="09 — TEAM CONTRIBUTIONS" width="100%"></p>

## Kontribusi Anggota

### Nadira Aulivia Az-Zahra

- Pengelolaan repository GitHub.
- Pembuatan banner dan README.
- Dokumentasi teknis.
- Diagram blok dan flowchart.
- Dokumentasi pengujian.
- Demonstrasi input keyboard pada ROS2 Jazzy dan penyimpanan bukti log.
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

Pembagian tanggung jawab di atas didukung oleh file yang telah tersedia dalam repository. Pengujian ESP32 fisik masih merupakan pekerjaan lanjutan; integrasi LIVE dengan data simulasi telah terdokumentasi. [Dokumentasi kontribusi](CONTRIBUTIONS.md).

## Referensi

1. [ROS2 Jazzy Documentation](https://docs.ros.org/en/jazzy/)
2. [Espressif ESP32 Documentation](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/)
3. [Arduino Documentation](https://docs.arduino.cc/)
4. [Rosbridge Suite](https://github.com/RobotWebTools/rosbridge_suite)
5. [ROSLIB.js](https://github.com/RobotWebTools/roslibjs)
6. [PySerial Documentation](https://pyserial.readthedocs.io/)
7. Dokumen proyek sebelumnya: Design Thinking Tongkat Adaptif Tunanetra.
8. [Docker Documentation](https://docs.docker.com/)
9. [GitHub Codespaces Documentation](https://docs.github.com/en/codespaces)

---

<p align="center">
  <img src="docs/readme-assets/footer.png" alt="Smart Assistive Cane — Assistive Robotics and Medical Technology" width="100%">
</p>

<p align="center">
  Developed by Nadira Aulivia Az-Zahra, Akhmad Rasyid Alfarabi, and Adelya Dwi Putri.
</p>
