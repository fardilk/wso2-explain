# 18 — Staging vs Production

## Analogi sederhana

Sebelum film besar tayang di bioskop, ada dulu **screening terbatas** untuk
kritikus dan tim produksi — pastikan tidak ada kesalahan teknis, subtitle benar,
sound bagus. Baru setelah itu tayang ke publik umum.

**Staging** = screening terbatas.
**Production** = tayang ke publik.

---

## Dua Lingkungan Utama

### Production (Prod)
Lingkungan **nyata** yang digunakan oleh instansi pemerintah yang sebenarnya.
- Data yang ada adalah data asli
- Downtime = instansi tidak bisa bertukar data → dampak nyata ke layanan publik
- Perubahan harus melalui proses approval dan pengujian

### Staging
Lingkungan **simulasi** yang identik dengan production, tapi tidak diakses pengguna nyata.
- Data palsu/dummy
- Boleh error — tidak ada dampak ke instansi
- Tempat menguji perubahan sebelum ke production

---

## Kenapa perlu Staging?

Bayangkan kamu update konfigurasi Kafka di production langsung — ternyata ada
kesalahan config → semua pertukaran data antar instansi terhenti.

Dengan staging:
1. Update konfigurasi di staging dulu
2. Uji semua scenario (normal, load tinggi, failure)
3. Kalau aman → baru deploy ke production

---

## Alur kerja perubahan (Change Management)

```
[Pengembangan/Konfigurasi baru]
            |
            v
     [Testing di Staging]
            |
     Lolos semua test?
       /         \
      Ya          Tidak
      |           |
      v           v
 [Approval]   [Perbaikan] → kembali ke staging
      |
      v
 [Deploy ke Production]
      |
      v
 [Monitor post-deployment]
```

---

## Di SPLP, staging dipakai untuk apa?

Dari scope.md, hampir semua pekerjaan dilakukan di staging dulu:

*"Hasil rancangan arsitektur kemudian diimplementasikan dan diuji pada lingkungan staging untuk memastikan kesiapan, stabilitas, dan kesesuaian sebelum dilanjutkan ke tahap deployment pada lingkungan production"*

Termasuk:
- Setup klaster Kafka → uji di staging dulu
- Konfigurasi WebSocket → uji di staging
- Integrasi mTLS → uji di staging
- Dashboard Grafana → uji di staging
- Semua pengujian (unit test, integration test, load test, penetration test) → di staging

---

## Jenis-jenis pengujian di Staging (dari scope.md)

| Jenis Test | Tujuan |
|---|---|
| **Unit Testing** | Uji komponen individual secara terisolasi |
| **Integration Testing** | Pastikan komponen bisa saling terhubung dan bertukar data |
| **Load Testing** | Uji performa saat trafik tinggi — berapa throughput maksimal? |
| **Stress Testing** | Uji batas sistem — kapan mulai gagal? |
| **Penetration Testing** | Simulasi serangan untuk temukan kerentanan keamanan |
| **Failure Scenario Testing** | Simulasi satu komponen mati — sistem recover dengan baik? |
| **End-to-End Testing** | Validasi alur bisnis lengkap dari awal sampai akhir |

---

## Perbedaan resource staging vs production

Biasanya staging menggunakan resource lebih kecil untuk hemat biaya,
tapi arsitekturnya identik:

| Aspek | Staging | Production |
|---|---|---|
| Jumlah node | Minimal | Sesuai capacity planning |
| Data | Dummy/anonymized | Data asli |
| Akses | Tim teknis internal | Semua tenant |
| Downtime tolerance | Tinggi (tidak masalah) | Sangat rendah |
| Monitoring | Basic | Lengkap dengan alerting |

---

> **Lanjut ke:** [19 - Observability](19-observability.md) — bagaimana tim SPLP
> tahu kondisi sistem berjalan dengan baik di production.
