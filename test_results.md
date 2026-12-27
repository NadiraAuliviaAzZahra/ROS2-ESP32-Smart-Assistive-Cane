# Hasil Pengujian dan Evaluasi

> Status 27 Desember 2026 — bukti dari repository anggota, demonstrasi keyboard pada ROS2 runtime, dan pengujian tambahan dengan mock. Tidak ada klaim pengujian fisik ESP32 atau koneksi Live yang belum dibuktikan.

## 1. Evaluasi prototipe sebelumnya

Dokumen *Design Thinking Tongkat Adaptif Tunanetra*, Kelompok 1, fase 4 (iterasi v0.2 dan v1.0), mencatat pembacaan ultrasonik belum stabil, suara buzzer kurang jelas di lingkungan ramai, serta rangkaian awal belum praktis. Iterasi berikutnya mencantumkan umpan balik getaran dan enclosure; akurasi sensor dan kenyamanan masih perlu ditingkatkan. Rubrik fase 5 belum diisi. Tidak tersedia angka akurasi, waktu respons, atau hasil uji pengguna yang dapat dilaporkan. Prototipe tersebut menggunakan Arduino Nano, bukan ESP32.

## 2. Bukti pengujian dari anggota

| Aspek | Bukti / temuan | Status |
|---|---|---|
| Struktur package ROS2 | [Tree package](docs/screenshots/package_structure.png) | Terdokumentasi |
| Publisher dan safety processor | [RQT Graph](docs/screenshots/rqt_graph.png) | Graph parsial; subscriber monitoring belum terlihat |
| Output subscriber | [Terminal klasifikasi](docs/screenshots/classification_test.png) | CLEAR, OBSTACLE, WATER, OBSTACLE_AND_WATER terlihat |
| Input serial virtual | [Terminal serial](docs/screenshots/serial_test.png) | Data 40 dan 100 cm serta true/false terlihat; bukan ESP32 fisik |
| Launch / rosbridge | [Daftar node](docs/screenshots/launch_rosbridge.png) | Node rosbridge terlihat; ada peringatan nama duplikat |
| Dashboard Demo | [Ringkasan Demo](dashboard/screenshots/01_ringkasan_demo.png) | Terdokumentasi oleh pengembang |
| ESP32 fisik | [Dokumentasi hardware](hardware/README.md) | Belum dirakit/diuji menurut dokumentasi anggota |
| WebSocket Live nyata | [Dokumentasi dashboard](dashboard/README.md) | Belum ada bukti pengujian end-to-end |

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
| C11 | 0 | false | UNKNOWN | OBSTACLE | Tidak sesuai |

10 dari 11 skenario sesuai target (90,9%). Target jarak nol mengikuti kontrak hardware (`<= 0` tidak valid); implementasi ROS2 saat ini menolak nilai `< 0`. Ini tingkat kesesuaian skenario uji fungsi, bukan akurasi sensor atau persentase keselamatan.

```mermaid
pie showData
    title Kesesuaian skenario uji fungsi klasifikasi
    "Sesuai" : 10
    "Tidak sesuai" : 1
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

## 5. Rencana pengujian lanjutan

| Pengujian | Kriteria penerimaan | Hasil aktual |
|---|---|---|
| ESP32 dan sensor | JSON valid pada baud 115200; peringatan lokal sesuai rancangan | Belum diuji |
| ROS2 ke dashboard Live | Ketiga topic diterima melalui WebSocket nyata | Belum dibuktikan |
| Integrasi lengkap | Sensor fisik menghasilkan status pada terminal dan dashboard | Belum diuji |
| RQT Graph lengkap | Publisher, safety processor, monitoring subscriber dan topik terlihat | Perlu screenshot tambahan |
| Jarak nol dan timeout | UNKNOWN sesuai kontrak | Perbaikan dan uji ulang diperlukan |

## 6. Kesimpulan

Bukti anggota mendukung demonstrasi ROS2 menggunakan data dummy/serial virtual, input keyboard dengan output terminal, dan dashboard Demo. Pengujian fungsi tambahan mengonfirmasi 10/11 skenario klasifikasi serta 6/6 skenario callback dashboard. Pengujian fisik ESP32, pengukuran performa sensor, dan koneksi Live penuh belum dapat disimpulkan. Sistem tetap prototipe akademis, bukan alat bantu yang telah divalidasi keselamatannya.

Lihat [catatan kendala](docs/troubleshooting.md) dan [template pengujian](tests/testing_template.md).
