# Dokumentasi Integrasi dan Pengujian Smart Assistive Cane

## 1. Arsitektur dan kontrak komunikasi

ESP32 → USB Serial → ROS2 → rosbridge WebSocket → dashboard. Peringatan lokal buzzer dan motor getar dirancang independen dari dashboard. Berdasarkan pemeriksaan source code, format serial adalah JSON per baris pada 115200 baud, satuan jarak cm, dan ambang awal 50 cm.

```json
{"distance":25.5,"water_detected":true}
```

| Topic | Tipe pesan |
|---|---|
| `/smart_cane/distance` | `std_msgs/msg/Float32` |
| `/smart_cane/water_detected` | `std_msgs/msg/Bool` |
| `/smart_cane/danger_level` | `std_msgs/msg/String` |

Ketiga nama topic dan tipe pesan cocok antara program ROS2 dan dashboard. Alamat WebSocket bawaan: `ws://localhost:9090`.

## 2. Pengujian fungsi penerimaan pesan dashboard

Pengujian tambahan dilakukan dengan Node.js menggunakan `dashboard/script.js` dari arsip repository terbaru. Antarmuka ROSLIB dan DOM diganti dengan mock, dan fungsi rendering diganti dengan penampung data. Callback penerima pesan asli dashboard dieksekusi dengan input sintetis. Status klasifikasi pada pengujian ini dikirim sebagai pesan mock, bukan dihitung oleh ROS2 yang berjalan.

| ID | Jarak (cm) | Air | Status masukan | Status diterima dashboard | Hasil |
|---|---:|---|---|---|---|
| M01 | 150 | false | CLEAR | CLEAR | Sesuai |
| M02 | 50 | false | OBSTACLE | OBSTACLE | Sesuai |
| M03 | 80 | true | WATER | WATER | Sesuai |
| M04 | 25.5 | true | OBSTACLE_AND_WATER | OBSTACLE_AND_WATER | Sesuai |
| M05 | -1 | false | UNKNOWN | UNKNOWN | Sesuai |
| M06 | — | — | Event koneksi ditutup | UNKNOWN; mode Live tetap aktif; connected=false | Sesuai |

Enam skenario sesuai keluaran yang diharapkan. Pada lima skenario penerimaan pesan, nilai jarak dan status air juga sesuai masukan. Pengujian ini tidak mengukur akurasi sensor, rendering browser, koneksi jaringan WebSocket nyata, maupun integrasi ESP32 fisik.

Reproduksi (jika Node.js tersedia, dari root repository):

```bash
node tests/dashboard_mock_test.cjs
```

## 3. Bukti pengujian yang sudah tersedia

- [Struktur package ROS2](../docs/screenshots/package_structure.png)
- [RQT Graph](../docs/screenshots/rqt_graph_complete.png)
- [Pengujian klasifikasi](../docs/screenshots/classification_test.png)
- [Pengujian serial virtual](../docs/screenshots/serial_test.png)
- [Launch dan rosbridge](../docs/screenshots/launch_rosbridge.png)
- [Dashboard Demo](../dashboard/screenshots/01_ringkasan_demo.png)
- [Dokumentasi hardware](../hardware/README.md)

## 4. Prosedur integrasi ROS2 dan dashboard

Pada komputer ROS2 Jazzy, buka terminal baru untuk masing-masing perintah setelah workspace dibangun dan environment diaktifkan sesuai [panduan ROS2](../ros2_ws/README.md).

```bash
ros2 run smart_cane dummy_publisher
ros2 run smart_cane safety_processor
ros2 run smart_cane monitoring_subscriber
ros2 launch rosbridge_server rosbridge_websocket_launch.xml
```

Jalankan empat perintah pada terminal terpisah. Jangan jalankan launch gabungan atau sensor publisher secara bersamaan dengan dummy publisher. Buka dashboard melalui server lokal sesuai [panduan dashboard](../dashboard/README.md), pilih Live ROS2, dan hubungkan ke `ws://localhost:9090` jika browser berada pada komputer yang sama, atau alamat IP komputer ROS2 pada jaringan lokal tepercaya. Jangan membuka port rosbridge ke internet publik.

Periksa perubahan indikator ketika data dummy dikirim, lalu dokumentasikan screenshot dashboard dan RQT Graph ketika node aktif. Uji putus koneksi dan catat keluaran aktual.

Untuk pengujian ESP32 fisik, hentikan dummy publisher dan ganti dengan sensor publisher pada port serial ESP32 yang sesuai. Periksa rangkaian dan tegangan sebelum mengaktifkan perangkat.

## 5. Temuan dan batasan

- Pemeriksaan kode menemukan perbedaan validasi jarak: dokumentasi hardware menandai jarak <= 0 sebagai tidak valid, sedangkan sensor publisher, safety processor dan fungsi klasifikasi lokal dashboard menggunakan kondisi < 0. Pada snapshot terbaru safety processor sudah menggunakan `<= 0`; mock test 11/11 PASS dan uji runtime jarak nol menghasilkan UNKNOWN. Validasi pada sensor publisher dan fungsi lokal dashboard masih perlu ditinjau.
- Pengujian mock tidak menggantikan pengujian browser; bukti browser LIVE terpisah tersedia pada hasil pengujian.
- Pengujian serial virtual dan dashboard Demo sudah didokumentasikan oleh anggota kelompok. Integrasi ROS2–dashboard melalui WebSocket telah diuji dengan data simulasi; pengujian ESP32 fisik masih diperlukan.
- Status CLEAR tidak menjamin lingkungan bebas bahaya.

## 6. Kesimpulan sementara

Kontrak pesan antarmodul sesuai berdasarkan pemeriksaan kode. Fungsi penerimaan pesan dashboard dan penanganan event putus koneksi telah diperiksa menggunakan mock. Pengujian mock ini tidak membuktikan koneksi jaringan; pengujian LIVE terpisah telah terdokumentasi. Integrasi fisik belum diuji.


Log eksekusi ulang tersedia pada [evidence/dashboard_mock.txt](evidence/dashboard_mock.txt). Pengujian fungsi klasifikasi terpisah tersedia di [hasil pengujian](../test_results.md).


Bukti LIVE: [monitoring](../docs/screenshots/dashboard_live_monitoring.png), [koneksi](../docs/screenshots/dashboard_live_connection.png), [putus koneksi](../docs/screenshots/dashboard_disconnected.png). Lihat [hasil lengkap](../test_results.md).
