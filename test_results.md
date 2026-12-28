# Hasil Pengujian dan Evaluasi

> Status 28 Desember 2026 — pengujian mock, ROS2 runtime, serial virtual, keyboard, dan dashboard LIVE menggunakan data simulasi. ESP32 fisik belum diuji.

## 1. Evaluasi prototipe sebelumnya

Dokumen *Design Thinking Tongkat Adaptif Tunanetra*, Kelompok 1, fase 4 (iterasi v0.2 dan v1.0), mencatat pembacaan ultrasonik belum stabil, suara buzzer kurang jelas di lingkungan ramai, serta rangkaian awal belum praktis. Iterasi berikutnya mencantumkan umpan balik getaran dan enclosure; akurasi sensor dan kenyamanan masih perlu ditingkatkan. Rubrik fase 5 belum diisi. Tidak tersedia angka akurasi, waktu respons, atau hasil uji pengguna yang dapat dilaporkan. Prototipe tersebut menggunakan Arduino Nano, bukan ESP32.

## 2. Bukti pengujian dari anggota

| Aspek | Bukti / temuan | Status |
|---|---|---|
| Struktur package ROS2 | [Tree package](docs/screenshots/package_structure.png) | Terdokumentasi |
| Publisher dan safety processor | [RQT Graph](docs/screenshots/rqt_graph_complete.png) | Graph lengkap; publisher, safety processor, dan monitoring subscriber terlihat |
| Output subscriber | [Terminal klasifikasi](docs/screenshots/classification_test.png) | CLEAR, OBSTACLE, WATER, OBSTACLE_AND_WATER terlihat |
| Input serial virtual | [Terminal serial](docs/screenshots/serial_test.png) | Data 40 dan 100 cm serta true/false terlihat; bukan ESP32 fisik |
| Launch / rosbridge | [Daftar node](docs/screenshots/launch_rosbridge.png) | Node rosbridge terlihat; ada peringatan nama duplikat |
| Dashboard Demo | [Ringkasan Demo](dashboard/screenshots/01_ringkasan_demo.png) | Terdokumentasi oleh pengembang |
| ESP32 fisik | [Dokumentasi hardware](hardware/README.md) | Belum dirakit/diuji menurut dokumentasi anggota |
| WebSocket Live nyata | [Bukti koneksi](docs/screenshots/dashboard_live_connection.png) | Berhasil terhubung menggunakan data simulasi ROS2 |

## 3. Pengujian fungsi klasifikasi dengan mock Python

Kode asli `safety_processor.py` dipanggil melalui callback dengan pengganti kelas pesan, clock, dan publisher. Ambang 50 cm, timeout 3 detik. Tidak menggunakan ROS2 runtime atau perangkat fisik.

| ID | Jarak (cm) | Air | Target | Keluaran | Hasil |
|---|---:|---|---|---|---|
| C01 | 150 | false | CLEAR | CLEAR | Sesuai |
| C02 | 51 | false | CLEAR | CLEAR | Sesuai |
| C03 | 50 | false | OBSTACLE | OBSTACLE | Sesuai |
| C04 | 35 | false | OBSTACLE | OBSTACLE | Sesuai |
| C05 | 80 | true | WATER | WATER | Sesuai |
| C06 | 50 | true | OBSTACLE_AND_WATER | OBSTACLE_AND_WATER | Sesuai |
| C07 | 25 | true | OBSTACLE_AND_WATER | OBSTACLE_AND_WATER | Sesuai |
| C08 | NaN | false | UNKNOWN | UNKNOWN | Sesuai |
| C09 | -1 | false | UNKNOWN | UNKNOWN | Sesuai |
| C10 | 100 (kedaluwarsa) | false | UNKNOWN | UNKNOWN | Sesuai |
| C11 | 0 | false | UNKNOWN | UNKNOWN | Sesuai |

Pengujian awal menghasilkan 10/11 skenario sesuai target (90,9%). Setelah validasi jarak diperbaiki dari < 0 menjadi <= 0 pada safety_processor.py, pengujian ulang menghasilkan 11/11 skenario sesuai target (100%). Hasil ini merupakan tingkat kesesuaian skenario uji fungsi, bukan akurasi sensor atau persentase keselamatan.

```mermaid
pie showData
    title Kesesuaian skenario uji fungsi klasifikasi
    "Sesuai" : 11
```

[Script Python](tests/classification_mock_test.py) · [Log hasil](tests/evidence/classification_mock.txt)

## 4. Pengujian callback dashboard dengan mock JavaScript

Enam skenario: penerimaan CLEAR, OBSTACLE, WATER, OBSTACLE_AND_WATER, UNKNOWN, dan event koneksi ditutup. Keenam skenario sesuai target. Status berasal dari pesan sintetis, bukan hasil klasifikasi ROS2 yang berjalan. DOM dan ROSLIB diganti mock, rendering diganti penampung data.

[Detail tabel dan prosedur integrasi](tests/integration_test.md) · [Script](tests/dashboard_mock_test.cjs) · [Log](tests/evidence/dashboard_mock.txt)

## Pengujian ROS2 runtime dengan input keyboard

Package `smart_cane` berhasil di-build di lingkungan ROS2 Jazzy (Docker dalam GitHub Codespaces). Node keyboard mengirim data masukan pengguna ke topik jarak dan air. Safety processor dan monitoring subscriber dijalankan dalam lingkungan ROS2 yang sama.

Pemeriksaan log `keyboard_test.txt` menemukan:

| Status | Kemunculan baris log |
|---|---:|
| CLEAR | 9 |
| OBSTACLE | 8 |
| WATER | 8 |
| OBSTACLE_AND_WATER | 8 |
| UNKNOWN | 401 |

Kelima kategori status teramati pada output subscriber. Jumlah kemunculan bukan jumlah percobaan independen atau pengukuran akurasi; node menerbitkan status berkala dan UNKNOWN dapat berulang saat tidak ada data baru. Pengujian menggunakan keyboard sebagai perangkat input dan terminal sebagai output, bukan ESP32 fisik.

[Program keyboard](ros2_ws/tools/keyboard_publisher.py) · [Log aktual](tests/evidence/keyboard_test.txt) · [Screenshot ringkasan log](docs/screenshots/keyboard_test.png.jpeg).

### Retest tambahan melalui Codespaces (28 Desember 2026)

Pada repository pendamping, pengujian ulang keyboard menampilkan kelima kategori status dan RQT virtual mode dummy menampilkan tiga node utama. Retest ini menggunakan salinan sebelum perbaikan validasi jarak nol; bukti uji jarak nol dan LIVE pada repository asli tetap menjadi acuan versi terbaru. [Log retest](https://github.com/NadiraAuliviaAzZahra/Smart-Assistive-Cane/blob/cdbb6a5/tests/evidence/keyboard_retest.txt) · [RQT virtual](https://github.com/NadiraAuliviaAzZahra/Smart-Assistive-Cane/blob/cdbb6a5/docs/screenshots/rqt_graph_retest.png) · [Panduan Docker](docker_codespaces_guide.md).

## 5. Pengujian integrasi dashboard LIVE

Pengujian dilakukan pada ROS2 Jazzy di Ubuntu WSL2 menggunakan dummy publisher, safety processor, monitoring subscriber, dan rosbridge WebSocket port 9090. Dashboard dijalankan melalui HTTP server port 8000.

| Pengujian | Bukti | Hasil |
|---|---|---|
| Koneksi LIVE | [Screenshot](docs/screenshots/dashboard_live_connection.png) | Terhubung |
| Monitoring LIVE | [Screenshot](docs/screenshots/dashboard_live_monitoring.png) | Data simulasi diterima dashboard |
| Subscription rosbridge | [Screenshot](docs/screenshots/rosbridge_subscription_test.png) | Ketiga topic terdaftar |
| Kondisi tanpa data sensor | [Screenshot](docs/screenshots/dashboard_sensor_timeout.png) | UNKNOWN dan ONLINE setelah koneksi ulang |
| Koneksi terputus | [Screenshot](docs/screenshots/dashboard_disconnected.png) | UNKNOWN dan OFFLINE |
| Validasi jarak 0 cm | [Input](docs/screenshots/zero_distance_input.png) dan [Output](docs/screenshots/zero_distance_output.png) | UNKNOWN |

## 6. Rencana pengujian lanjutan

| Pengujian | Kriteria penerimaan | Hasil aktual |
|---|---|---|
| ESP32 dan sensor | JSON valid pada baud 115200; peringatan lokal sesuai rancangan | Belum diuji |
| ROS2 ke dashboard Live | Ketiga topic diterima melalui WebSocket nyata | Berhasil menggunakan data simulasi ROS2 |
| Integrasi lengkap | Sensor fisik menghasilkan status pada terminal dan dashboard | Belum diuji |
| RQT Graph lengkap | Publisher, safety processor, monitoring subscriber dan topik terlihat | Berhasil; screenshot tersedia |
| Jarak nol dan timeout | UNKNOWN sesuai kontrak | Sesuai pada mock test; jarak nol juga diuji pada ROS2 runtime |

## 7. Kesimpulan

Bukti pengujian mendukung demonstrasi ROS2 menggunakan data dummy, serial virtual, keyboard, dan dashboard LIVE. Pengujian fungsi menghasilkan 11/11 skenario klasifikasi dan 6/6 skenario callback dashboard sesuai target. Integrasi WebSocket berhasil menggunakan data simulasi ROS2. Pengujian ESP32 fisik, performa sensor, dan validasi keselamatan masih diperlukan. Sistem tetap merupakan prototipe akademis.

Lihat [catatan kendala](docs/troubleshooting.md) dan [template pengujian](tests/testing_template.md).
