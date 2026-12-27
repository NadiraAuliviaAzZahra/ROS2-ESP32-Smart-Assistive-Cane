# Diagram Blok Sistem

Diagram blok rancangan pengembangan Smart Assistive Cane
berbasis ESP32 dan ROS2.

```mermaid
flowchart LR
    subgraph A["INPUT"]
        direction TB
        S1["Sensor Ultrasonik"]
        S2["Sensor Air"]
    end

    subgraph B["PROCESSING"]
        M["ESP32"]
    end

    subgraph C["LOCAL OUTPUT"]
        direction TB
        O1["Buzzer"]
        O2["Motor Getar"]
    end

    subgraph D["ROS2 SYSTEM"]
        direction TB
        P["Sensor Publisher"]
        Q["Safety Processor"]
        R["Monitoring Subscriber"]
        P --> Q --> R
    end

    subgraph E["MONITORING"]
        direction TB
        W["Rosbridge"]
        V["Web Dashboard"]
        W --> V
    end

    S1 --> M
    S2 --> M
    M --> O1
    M --> O2
    M -->|USB Serial| P
    P --> W
    Q --> W

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef process fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef ros fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef monitor fill:#CCFBF1,stroke:#0D9488,color:#134E4A

    class S1,S2 input
    class M process
    class O1,O2 output
    class P,Q,R ros
    class W,V monitor
```

## Keterangan

1. Input: sensor ultrasonik dan sensor air.
2. Processing: pengolahan data menggunakan ESP32.
3. Local output: peringatan suara dan getaran.
4. ROS2 system: komunikasi dan klasifikasi data sensor.
5. Monitoring: visualisasi data melalui website.

Peringatan lokal dirancang agar tetap berfungsi
tanpa koneksi ROS2 dan dashboard.

Diagram merupakan rancangan pengembangan sistem
dan belum menunjukkan hasil verifikasi integrasi.


## Pembaruan status (27 Desember 2026)

Source code firmware, package ROS2 dan dashboard telah tersedia. Diagram/panduan tetap menjelaskan rancangan sistem; demonstrasi serial virtual dan dashboard Demo terdokumentasi, sedangkan integrasi ESP32 fisik dan Live WebSocket belum terverifikasi. Lihat [hasil pengujian](test_results.md) dan [kendala](docs/troubleshooting.md).
