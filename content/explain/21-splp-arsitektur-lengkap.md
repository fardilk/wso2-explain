# 21 — SPLP: Arsitektur Lengkap & Spesifikasi

## Gambaran besar

Setelah 20 topik sebelumnya, sekarang kita rangkai semuanya.

SPLP bukan satu aplikasi — ini adalah **ekosistem** dari banyak komponen yang bekerja
bersama. Bayangkan seperti bandara: ada terminal (portal), jalur penerbangan (API Gateway),
kontrol udara (monitoring), sistem keamanan (SIEM/WAF), identitas penumpang (Identity Server),
dan bagasi (Kafka/data). Semuanya harus terhubung dan tidak boleh ada yang mati sendiri.

---

## Peta komponen SPLP

```
┌─────────────────────────────────────────────────────────────────┐
│                        SPLP Platform                            │
│                    (Private Cloud: Flou)                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               Kubernetes Cluster                          │  │
│  │   3 Master Node (Control Plane HA)                        │  │
│  │   + Worker Nodes                                          │  │
│  │                                                           │  │
│  │  ┌─────────────┐   ┌─────────────┐   ┌───────────────┐  │  │
│  │  │  WSO2 APIM  │   │  WSO2 IS    │   │ Apache Kafka  │  │  │
│  │  │  (Gateway + │   │  (Identity  │   │ (Message      │  │  │
│  │  │  Publisher +│   │   Server +  │   │  Broker +     │  │  │
│  │  │  Dev Portal +│  │   SSO)      │   │  Routing)     │  │  │
│  │  │  Key Mgr)   │   └─────────────┘   └───────────────┘  │  │
│  │  └─────────────┘                                         │  │
│  │                                                           │  │
│  │  ┌─────────────┐   ┌─────────────┐   ┌───────────────┐  │  │
│  │  │  Grafana +  │   │   Wazuh     │   │  VPN Server   │  │  │
│  │  │  Loki +     │   │  (SIEM/IDS) │   │  (OpenVPN /   │  │  │
│  │  │  Prometheus +│  │  + ModSec   │   │   WireGuard)  │  │  │
│  │  │  ClickHouse │   │  (WAF)      │   │               │  │  │
│  │  └─────────────┘   └─────────────┘   └───────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Object Storage: CEPH / MinIO  (log transaksi JSON)            │
└─────────────────────────────────────────────────────────────────┘
           ↕ VPN terenkripsi
┌──────────────────┐   ┌──────────────────┐
│ Instansi Pemda   │   │  K/L Pemerintah  │
│ (Pengguna API)   │   │ (Penyedia API)   │
└──────────────────┘   └──────────────────┘
```

---

## Spesifikasi infrastruktur

### Cloud & Orkestrasi
| Komponen | Spesifikasi |
|---|---|
| **Cloud Provider** | Flou (private cloud) |
| **Orkestrasi** | Kubernetes |
| **Master Node** | 3 node (High Availability control plane) |
| **Worker Node** | Sesuai capacity planning |

### WSO2 API Manager
| Komponen | Detail |
|---|---|
| **Bahasa utama** | Java (~90.3%) |
| **Bahasa lain** | Jinja (6%), Shell (1%), Batchfile (0.9%), Python (0.7%) |
| **Protokol** | HTTP / HTTPS, WebSocket (WS/WSS), RESTful API |
| **Format data** | JSON (utama), XML (opsional) |
| **Fitur keamanan** | JWT validation, Rate limiting, mTLS (opsional) |
| **Lisensi** | Apache 2.0 |

### Komponen dan fungsinya
| Komponen | Produk | Fungsi Utama |
|---|---|---|
| **API Gateway** | WSO2 APIM | Routing, security enforcement, throttling |
| **API Publisher** | WSO2 APIM | Manajemen siklus hidup API |
| **Developer Portal** | WSO2 APIM | Konsumsi API oleh instansi |
| **Key Manager** | WSO2 APIM | OAuth2, OIDC, JWT |
| **Identity Server** | WSO2 IS | SSO, autentikasi terpusat |
| **Message Broker** | Apache Kafka | Pertukaran data asinkron |
| **Monitoring** | Grafana + Loki + ClickHouse + Prometheus | Observabilitas & dashboard |
| **Tracing** | Jaeger | Distributed tracing |
| **SIEM/IDS** | Wazuh | Deteksi ancaman & log keamanan |
| **WAF** | ModSecurity (Nginx) | Proteksi OWASP Top 10 |
| **VPN** | OpenVPN / WireGuard | Akses aman ke portal |
| **Object Storage** | CEPH / MinIO | Simpan log transaksi (format JSON) |

---

## Dua jenis data di SPLP

### 1. Data Log Transaksi
- **Apa:** Catatan aktivitas setiap transaksi API antar sistem
- **Format:** File log `.txt` berisi JSON
- **Dikumpulkan:** Otomatis, real-time
- **Disimpan di:** Object storage (CEPH/MinIO)
- **Kategori SPBE:** RAD.09 — Data Informasi Pemerintahan Umum

### 2. Data Nama & PIC Instansi
- **Apa:** Identitas instansi pengguna SPLP dan penanggung jawab teknisnya
- **Format:** Data identitas (nama instansi, nama PIC, kontak)
- **Dikumpulkan:** Manual, saat onboarding instansi baru
- **Kategori SPBE:** RAD.09 — Data Informasi Pemerintahan Umum

---

## Alur data lengkap di SPLP

### Alur Sinkron (via API Gateway)
```
Instansi A (Consumer)
    |
    | 1. Login via VPN
    | 2. Minta token ke Key Manager (OAuth2)
    | 3. Kirim request + token ke API Gateway
    v
[WSO2 API Gateway]
    | 4. Validasi token (→ Identity Server)
    | 5. Cek rate limit & WAF
    | 6. Log transaksi (→ Kafka → ClickHouse)
    | 7. Forward ke backend
    v
Instansi B (Provider/Backend)
    |
    | 8. Proses & balas
    v
[API Gateway] → balik ke Instansi A
```

### Alur Asinkron (via Kafka)
```
Instansi Penyedia Data
    |
    | Publish event ke Kafka topic
    v
[Kafka Cluster] — tersimpan, direplikasi
    |
    ├── Consumer: Instansi A (terima kapan siap)
    ├── Consumer: Instansi B
    └── Consumer: Dashboard Monitoring
```

---

## Output yang dihasilkan proyek SPLP

### Dokumen
| Dokumen | Isi |
|---|---|
| Desain Arsitektur | Blueprint teknis seluruh sistem |
| Capacity Planning | Kebutuhan CPU, RAM, storage per komponen |
| Test Plan & Laporan Uji | Unit, integration, load, pen-test, E2E |
| User Manual | Panduan operasional untuk tim teknis |
| Manajemen Risiko | Penilaian & mitigasi risiko keamanan (ISO 27001, BSSN No.4/2021) |

### Sistem yang Dibangun
| Deliverable | Keterangan |
|---|---|
| Klaster Kafka | Broker, partisi, replikasi, mTLS, ACL |
| WebSocket di APIM | WS/WSS aktif di API Gateway |
| Portal Katalog API | Search, filter, self-service subscription |
| Modul Permintaan Data | Ticketing untuk request API baru |
| Dashboard Observability | Single pane of glass (Grafana terpadu) |
| Sistem Identitas Terpusat | SSO + RBAC untuk semua komponen |
| Sistem Deteksi Keamanan | Wazuh SIEM/IDS + ModSecurity WAF |
| Layanan VPN | OpenVPN/WireGuard + MFA + SOP onboarding |

---

## Kepatuhan regulasi

SPLP harus memenuhi dua standar keamanan:

| Standar | Cakupan di SPLP |
|---|---|
| **Peraturan BSSN No. 4 Tahun 2021** | Pengamanan aplikasi web dan sistem integrasi layanan pemerintah |
| **ISO 27001** | Prosedur manajemen insiden, kebijakan kontrol akses, manajemen risiko |

---

## Ringkasan: kenapa semua komponen ini perlu ada?

| Kalau tidak ada... | Akibatnya... |
|---|---|
| API Gateway | Tidak ada kontrol akses, tidak ada monitoring terpusat |
| Identity Server / SSO | Setiap sistem kelola akun sendiri — kacau dan tidak aman |
| Kafka | Data hilang kalau penerima sedang down, tidak ada distribusi ke banyak konsumen |
| Kubernetes | Tidak bisa scale otomatis, deployment manual, tidak HA |
| Observability | Tidak tahu sistem sedang bermasalah sampai sudah terlambat |
| WAF + SIEM | Serangan tidak terdeteksi, tidak ada respons otomatis |
| VPN | Portal manajemen terbuka ke internet, risiko sangat tinggi |
| mTLS di Kafka | Siapa saja di jaringan yang sama bisa baca/tulis ke Kafka |

---

> Semua 20 istilah yang sudah kamu pelajari adalah bagian dari satu sistem yang saling
> bergantung. Tidak ada komponen yang berdiri sendiri — itulah yang membuat sistem
> seperti SPLP kompleks sekaligus menarik untuk dipelajari.
