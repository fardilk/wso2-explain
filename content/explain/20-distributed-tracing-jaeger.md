# 20 — Distributed Tracing & Jaeger

## Analogi sederhana

Bayangkan kamu pesan paket online. Paketnya melalui banyak tahap: seller → gudang →
ekspedisi kota asal → sortir pusat → ekspedisi kota tujuan → kurir → tangan kamu.

Dengan **nomor resi**, kamu bisa lacak di tahap mana paketnya sekarang,
berapa lama di setiap titik, dan di mana kalau ada yang macet.

**Distributed Tracing** = nomor resi untuk setiap request di sistem SPLP.

---

## Kenapa Butuh Distributed Tracing?

Di sistem monolitik (satu aplikasi besar), kalau ada error, tinggal lihat log
di satu tempat. Mudah.

Di sistem terdistribusi seperti SPLP, satu request bisa melalui banyak komponen:

```
Request dari Pemda Bandung:
  → API Gateway (WSO2)
    → Identity Server (cek token)
    → Backend Dukcapil
      → Database Dukcapil
    → Kafka (log transaksi)
    → Response balik ke Pemda
```

Kalau ada yang lambat atau error, **di mana tepatnya?**
Tanpa tracing, kamu harus cek log di 5 sistem berbeda dan coba cocokkan manual.

---

## Cara Kerja Distributed Tracing

### Trace & Span

**Trace** = perjalanan lengkap satu request dari awal sampai akhir.
**Span** = satu "langkah" dalam perjalanan itu.

```
Trace ID: abc-123 (satu request Pemda Bandung ke Dukcapil)

  [Span 1: API Gateway]          0ms → 45ms   (45ms)
    [Span 2: Token Validation]   5ms → 20ms   (15ms)
    [Span 3: Backend Call]      20ms → 40ms   (20ms)
      [Span 4: DB Query]        22ms → 38ms   (16ms)
    [Span 5: Kafka Log]         40ms → 44ms   (4ms)
```

Langsung terlihat: Span 4 (DB Query) memakan 16ms — mungkin perlu dioptimasi.

### Context Propagation

Supaya bisa dilacak, setiap komponen harus meneruskan **trace context** (Trace ID +
Span ID) ke komponen berikutnya via header HTTP atau metadata Kafka.

```
Gateway tambahkan header:
  X-Trace-ID: abc-123
  X-Span-ID: span-1

Backend Dukcapil terima header → buat span baru dengan parent = span-1
Database query → buat span baru dengan parent = span dari backend
```

---

## Jaeger

Jaeger adalah tools open-source untuk **mengumpulkan, menyimpan, dan
memvisualisasikan** distributed traces.

### Komponen Jaeger:
```
[Komponen SPLP]              [Komponen SPLP]
(API Gateway)                (Backend Dukcapil)
     |                              |
     | kirim trace data             |
     v                              v
              [Jaeger Collector]
                     |
                     v
              [Jaeger Storage]
                     |
                     v
              [Jaeger UI]
              (web dashboard untuk
               visualisasi trace)
```

### Tampilan Jaeger UI:
```
Trace: abc-123 | Total: 45ms | Services: 4

▼ api-gateway                    [████████████████████████] 45ms
  ▼ identity-server          [█████]  15ms
  ▼ backend-dukcapil                [██████████] 20ms
    ▼ postgresql                    [███████████] 16ms
  ▼ kafka-producer                              [██] 4ms
```

---

## Di SPLP, Distributed Tracing dipakai untuk:

1. **Debugging latency** — kenapa request tertentu lambat? Di komponen mana bottleneck-nya?

2. **Root cause analysis** — kalau ada error, trace langsung tunjukkan di span mana gagalnya

3. **SLA monitoring** — pastikan latency end-to-end di bawah threshold yang disepakati

4. **Audit trail** — dokumentasi bahwa data sudah melewati proses yang benar

---

## Dari scope.md

*"Menerapkan distributed tracing melalui propagasi konteks pelacakan di API Gateway
serta melakukan uji coba terbatas pada beberapa instansi percontohan"*

Artinya: fase pertama, tracing diaktifkan di API Gateway dan dicoba di beberapa instansi
pilot dulu, sebelum rolling out ke semua instansi.

---

## Hubungan dengan komponen lain

```
Jaeger ──────→ Loki (log per trace ID)
               Grafana (visualisasi terpadu)
               ClickHouse (analisis performa historis)
```

Di dashboard Grafana, bisa klik satu titik anomali di grafik metrics
→ langsung jump ke trace yang relevan di Jaeger
→ lihat detail di mana tepatnya masalahnya

---

## Selesai! Kamu sudah baca semua 20 istilah kunci SPLP.

Kembali ke [index](00-index.md) untuk review topik tertentu, atau lanjut
belajar dengan praktik di folder `labs/`.
