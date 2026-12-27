# Flowchart Sistem

Flowchart rancangan algoritma Smart Assistive Cane
berbasis ESP32 dan ROS2.

```mermaid
flowchart TD
    A([Mulai]) --> B["Inisialisasi Sistem"]
    B --> C[/"Baca Sensor Jarak dan Air"/]
    C --> D{"Data Valid?"}

    D -->|Tidak| U["UNKNOWN"]
    D -->|Ya| E{"Jarak ≤ 50 cm?"}

    E -->|Ya| F{"Air Terdeteksi?"}
    E -->|Tidak| G{"Air Terdeteksi?"}

    F -->|Ya| H["OBSTACLE_AND_WATER"]
    F -->|Tidak| I["OBSTACLE"]
    G -->|Ya| J["WATER"]
    G -->|Tidak| K["CLEAR"]

    H --> L["Aktifkan Peringatan"]
    I --> L
    J --> L
    K --> M["Peringatan Bahaya Nonaktif"]
    U --> N["Indikasi Gangguan"]

    L --> O[/"Kirim Data Serial"/]
    M --> O
    N --> O

    O --> P["ROS2 dan Dashboard"]
    O -->|Ulangi Pembacaan| C

    classDef start fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef process fill:#F1F5F9,stroke:#64748B,color:#1E293B
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef danger fill:#FEE2E2,stroke:#DC2626,color:#991B1B
    classDef safe fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef unknown fill:#E5E7EB,stroke:#6B7280,color:#374151
    classDef data fill:#CCFBF1,stroke:#0D9488,color:#134E4A

    class A start
    class B,L,M,N process
    class D,E,F,G decision
    class H,I,J danger
    class K safe
    class U unknown
    class C,O,P data
```

## Keterangan Warna

| Warna | Keterangan |
|---|---|
| Biru | Awal sistem |
| Abu-abu | Proses dan gangguan |
| Kuning | Pengambilan keputusan |
| Merah | Kondisi bahaya terdeteksi |
| Hijau | Tidak ada bahaya terdeteksi |
| Teal | Input, komunikasi, dan monitoring |

## Parameter Sistem

- Ambang jarak awal: 50 cm.
- Satuan jarak: sentimeter.
- Baud rate: 115200.
- Komunikasi serial: JSON per baris.
- WebSocket port: 9090.

## Catatan

Flowchart merupakan rancangan algoritma.
Ambang jarak belum divalidasi sebagai standar keselamatan.

Status CLEAR tidak menjamin lingkungan bebas bahaya.

Pembacaan sensor dan peringatan lokal tidak boleh
bergantung pada koneksi ROS2 maupun dashboard.

Penanganan data tidak valid dan gangguan komunikasi
akan disesuaikan dengan implementasi hardware dan ROS2.


## Pembaruan status (27 Desember 2026)

Source code firmware, package ROS2 dan dashboard telah tersedia. Diagram/panduan tetap menjelaskan rancangan sistem; demonstrasi serial virtual dan dashboard Demo terdokumentasi, sedangkan integrasi ESP32 fisik dan Live WebSocket belum terverifikasi. Lihat [hasil pengujian](test_results.md) dan [kendala](docs/troubleshooting.md).
