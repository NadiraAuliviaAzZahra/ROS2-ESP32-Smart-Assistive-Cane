# Project Overview

## Smart Assistive Cane

Pengembangan Tongkat Pintar sebagai Alat Bantu Mobilitas
Tunanetra Berbasis ESP32 dan ROS2.

## Latar Belakang

Mobilitas mandiri merupakan salah satu kebutuhan penting
bagi penyandang disabilitas netra. Keberadaan rintangan
dan genangan air dapat menjadi tantangan ketika pengguna
beraktivitas di lingkungan sehari-hari.

Smart Assistive Cane dikembangkan sebagai teknologi
asistif yang memberikan informasi tambahan mengenai
kondisi lingkungan melalui sensor dan aktuator.

## Pengembangan Prototipe

Proyek ini merupakan pengembangan dari prototipe
Tongkat Adaptif Tunanetra yang sebelumnya menggunakan
Arduino Nano.

| Aspek | Prototipe Awal | Rancangan Pengembangan |
|---|---|---|
| Mikrokontroler | Arduino Nano | ESP32 |
| Deteksi rintangan | Sensor ultrasonik | Sensor ultrasonik |
| Deteksi air | Sensor air | Sensor air |
| Peringatan | Buzzer dan motor getar | Buzzer dan motor getar |
| Middleware | Tidak menggunakan ROS2 | ROS2 Jazzy |
| Monitoring | Belum tersedia | Website dashboard |
| Komunikasi data | Pemrosesan lokal | USB Serial dan WebSocket |

## Hubungan dengan Robotika Medis

Proyek ini berada dalam lingkup teknologi asistif
dan penerapan konsep robotika untuk membantu
mobilitas penyandang disabilitas netra.

Sistem menggabungkan sensor, mikrokontroler, aktuator,
pengolahan data, dan antarmuka monitoring.

## Tujuan Pengembangan

1. Mengembangkan sistem deteksi rintangan.
2. Mengembangkan sistem deteksi genangan air.
3. Memberikan peringatan suara dan getaran.
4. Mengintegrasikan data sensor dengan ROS2.
5. Menyediakan dashboard monitoring.

## Ruang Lingkup

Sistem difokuskan pada deteksi rintangan dan air,
peringatan lokal, komunikasi data, serta monitoring.

Sistem tidak mencakup navigasi otonom, GPS,
maupun diagnosis medis.

## Status Pengembangan

Prototipe awal Arduino Nano telah tersedia.
Implementasi ESP32 dan ROS2 masih dalam tahap
pengembangan dan memerlukan pengujian.

## Referensi Prototipe Awal

Dokumen Design Thinking Tongkat Adaptif Tunanetra,
Kelompok 1, proyek sebelumnya.

Prototipe awal merupakan hasil kerja kelompok sebelumnya,
bukan hasil pengembangan eksklusif kelompok saat ini.


## Pembaruan 27 Desember 2026

Firmware ESP32, package ROS2 dan dashboard telah tersedia. Demonstrasi serial virtual, keyboard, RQT lengkap serta dashboard Demo dan LIVE dengan data simulasi ROS2 terdokumentasi. Integrasi fisik belum diuji. Lihat [hasil pengujian](../test_results.md).
