# Kendala dan Troubleshooting

Catatan ini membedakan temuan yang tercatat dari tindakan yang masih diusulkan; solusi belum ditandai berhasil tanpa bukti uji ulang.

| ID | Temuan / sumber | Penanganan atau rekomendasi | Status |
|---|---|---|---|
| K01 | Prototipe Nano v0.2: pembacaan ultrasonik tidak stabil (dokumen Design Thinking fase 4) | Periksa pemasangan, posisi sensor dan validitas pembacaan; evaluasi ulang terhadap jarak acuan | Evaluasi awal tercatat; pengujian kuantitatif belum tersedia |
| K02 | Buzzer kurang jelas di lingkungan ramai (dokumen yang sama) | Iterasi v1.0 mencantumkan motor getar sebagai umpan balik tambahan | Perubahan rancangan tercatat; efektivitas belum diukur |
| K03 | ESP32 fisik belum tersedia/dirakit menurut hardware README | Gunakan simulator serial `tools/serial_dummy_device.py` agar pengembangan ROS2 dapat berlangsung | Serial virtual terdokumentasi, bukan ESP32 fisik |
| K04 | [Peringatan node duplikat](screenshots/launch_rosbridge.png) | Hentikan node/launch lama dengan Ctrl+C; gunakan hanya satu publisher dan satu instans processor/subscriber; cek `ros2 node list` | Perlu verifikasi ulang |
| K05 | RQT Graph awal belum menampilkan monitoring subscriber | Jalankan subscriber, sesuaikan filter RQT Graph, dan refresh | Selesai; [bukti graph lengkap](screenshots/rqt_graph_complete.png) |
| K06 | Pengujian awal jarak 0 cm menghasilkan OBSTACLE | Perbaiki validasi jarak pada safety_processor.py agar nilai nol menghasilkan UNKNOWN | Selesai pada safety processor; mock test 11/11 PASS dan [bukti runtime](screenshots/zero_distance_output.png) |
| K07 | Live WebSocket sebelumnya belum diuji | Jalankan rosbridge port 9090 dan hubungkan dashboard dalam mode LIVE ROS2 | Berhasil menggunakan data simulasi; [bukti koneksi](screenshots/dashboard_live_connection.png) |

| K08 | Pada retest Codespaces, safety processor belum muncul saat pengecekan pertama | Ulangi `ros2 node list` setelah discovery | Teratasi pada retest |
| K09 | RQT virtual kosong atau jendela kecil | Gunakan Xvfb, perbesar jendela dengan xdotool, pilih Nodes/Topics (all), sesuaikan filter dan refresh | Teratasi pada repo pendamping; [panduan](../docker_codespaces_guide.md#5-rqt-graph-melalui-layar-virtual) |
| K10 | `docker: command not found` saat menyalin screenshot dari terminal container | Jalankan `docker cp` dari terminal bash host Codespaces | Teratasi pada retest |

## Panduan jika terjadi kendala tambahan

| Gejala | Pemeriksaan |
|---|---|
| `ros2: command not found` | Source `/opt/ros/jazzy/setup.bash`; pastikan instalasi ROS2 selesai |
| Package tidak ditemukan | Build dari `ros2_ws`, kemudian source `install/setup.bash` pada setiap terminal |
| Serial port tidak ditemukan | Periksa port yang aktual; gunakan port `/dev/pts/...` dari simulator untuk demonstrasi virtual |
| Serial permission denied | Periksa izin port dan keanggotaan grup perangkat; hindari membuka akses global ke perangkat |
| Status UNKNOWN | Periksa validitas input, publisher aktif, dan timeout 3 detik |
| Dashboard tidak tersambung | Periksa alamat WebSocket, server lokal, CDN ROSLIB, jaringan dan rosbridge; jangan mengekspos port tanpa proteksi |

## Catatan anggota

Tambahkan tanggal, pesan error asli, langkah penanganan, hasil uji ulang, dan screenshot bila ada. Panduan umum di atas tidak berarti semua error tersebut benar-benar dialami.
