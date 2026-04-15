# 19 — Observability (Grafana, Loki, Prometheus, ClickHouse)

## Analogi sederhana

Bayangkan kamu pilot pesawat. Di depanmu ada **panel instrumen** yang menampilkan:
ketinggian, kecepatan, suhu mesin, bahan bakar, arah angin — semua real-time.
Kamu tidak bisa lihat langsung ke dalam mesin, tapi kamu tahu kondisi pesawat
dari angka-angka di panel itu.

**Observability** adalah panel instrumen untuk sistem SPLP.

---

## Apa itu Observability?

Observability = kemampuan memahami **kondisi internal sistem** hanya dari output
yang bisa diamati dari luar.

Tiga pilar observability:

| Pilar | Pertanyaan yang dijawab | Contoh |
|---|---|---|
| **Metrics** | Berapa? Seberapa banyak? | CPU 80%, 1000 req/detik, latency 200ms |
| **Logs** | Apa yang terjadi? Kapan? | "2024-01-15 10:23 ERROR: JWT token expired for tenant pemda-bdg" |
| **Traces** | Perjalanan satu request ke mana saja? | Request masuk Gateway → Identity Server → Backend → kembali (lihat file 20) |

---

## Tools Observability di SPLP

### Prometheus
**Kolektor dan penyimpan metrics.**

Prometheus "scraping" (mengambil) metrics dari semua komponen secara berkala:
```
Setiap 15 detik, Prometheus tanya ke WSO2:
"Berapa total request yang masuk? Berapa yang error? Latency rata-rata berapa?"

WSO2 jawab → Prometheus simpan datanya

Setiap 15 detik, tanya ke Kafka:
"Berapa consumer lag? Throughput berapa?"
```

Prometheus juga bisa trigger **alert** kalau nilai metrics melewati threshold:
```
Kalau error rate > 5% selama 5 menit → kirim alert ke tim
```

### Grafana
**Visualisasi dashboard** — tampilkan data dari berbagai sumber dalam satu layar.

Grafana tidak simpan data sendiri. Dia "baca" dari Prometheus, Loki, ClickHouse,
lalu tampilkan sebagai grafik, tabel, gauge, dll.

```
┌─────────────────────────────────────────────────┐
│              Grafana Dashboard                   │
│                                                  │
│  [API Request Rate]   [Error Rate]   [Latency]  │
│  ████░░░░  1.2k/s    █░░░░  0.3%    ▄▆█▄  45ms │
│                                                  │
│  [Kafka Throughput]   [Consumer Lag]             │
│  ▂▄▆▇█▇▆  500 msg/s  ░░░░░  0                  │
│                                                  │
│  [Active Tenants]     [System Health]            │
│  47                   ████  99.9%                │
└─────────────────────────────────────────────────┘
```

### Loki
**Penyimpanan dan pencarian log** — seperti Elasticsearch tapi untuk log.

Log dari semua komponen (API Gateway, Kafka, server) dikirim ke Loki.
Tim bisa search log dari Grafana:
```
{app="wso2-gateway"} |= "ERROR" | json | line_format "{{.tenant}} {{.message}}"
```
Artinya: "Tampilkan semua log ERROR dari WSO2 Gateway, format json, tunjukkan tenant dan pesan errornya"

### ClickHouse
**Database analitik** — menyimpan data transaksi untuk analisis dan laporan.

Kenapa tidak cukup Loki saja?
- Loki bagus untuk **search log** (cari error tertentu)
- ClickHouse bagus untuk **analisis agregat** (berapa total transaksi bulan ini per instansi?)

ClickHouse bisa menjawab query seperti:
```sql
SELECT instansi, COUNT(*) as total_transaksi, AVG(latency_ms)
FROM api_transactions
WHERE tanggal >= '2024-01-01'
GROUP BY instansi
ORDER BY total_transaksi DESC
```

Di scope.md disebutkan tantangan: **delay 5 menit** dalam tampilkan data di dashboard.
Salah satu pekerjaan adalah mengurangi delay ini agar lebih real-time.

---

## Masalah yang dipecahkan di proyek SPLP

Dari scope.md, ada beberapa masalah observability yang perlu diselesaikan:

### 1. Delay 5 menit pada dashboard
Saat ini data di dashboard monitoring terlambat 5 menit dari realitas.
Untuk sistem pemerintahan, ini terlalu lama untuk deteksi masalah.

Solusi yang dirancang: arsitektur real-time dengan Kafka sebagai pipeline log.

### 2. Redundansi penyimpanan
Saat ini log disimpan di beberapa tempat sekaligus → pemborosan storage.
Dirancang arsitektur log terpusat yang lebih efisien.

### 3. Monitoring terpisah untuk API vs Kafka
Saat ini monitoring API dan monitoring Kafka masing-masing terpisah.
Akan dikonsolidasikan ke satu dashboard terpadu (Single Pane of Glass).

---

## Single Pane of Glass

Dari scope.md: *"Membangun dasbor terpusat (Single Pane of Glass)"*

Konsep: **satu layar** untuk monitor semua komponen SPLP — bukan buka 5 tab berbeda.

```
[Satu Grafana Dashboard]
        |
        ├── API Management metrics (dari Prometheus)
        ├── Kafka metrics (dari Prometheus)
        ├── Log error (dari Loki)
        ├── Security alerts (dari Wazuh)
        └── Transaksi analytics (dari ClickHouse)
```

---

> **Lanjut ke:** [20 - Distributed Tracing & Jaeger](20-distributed-tracing-jaeger.md) —
> cara melacak perjalanan satu request melewati banyak komponen.
