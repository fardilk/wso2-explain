# 15 — Dead Letter Queue (DLQ)

## Analogi sederhana

Bayangkan kantor pos yang punya **rak khusus** untuk surat-surat yang tidak berhasil
diantarkan — alamatnya tidak ditemukan, atau penerima sedang tidak ada di tempat
berkali-kali.

Surat-surat itu tidak langsung dibuang. Disimpan di rak khusus (**dead letter**),
dan petugas pos bisa review nanti: mau dikirim ulang, dikembalikan ke pengirim,
atau memang dibuang.

**Dead Letter Queue (DLQ) adalah rak itu.**

---

## Apa itu DLQ?

DLQ = tempat penampungan untuk **pesan yang gagal diproses** setelah beberapa
kali percobaan (retry).

### Alur normal:
```
Producer → [Kafka Topic] → Consumer proses pesan → Sukses ✓
```

### Alur dengan kegagalan:
```
Producer → [Kafka Topic] → Consumer coba proses → Gagal
                                    ↓ retry 1 → Gagal
                                    ↓ retry 2 → Gagal
                                    ↓ retry 3 → Gagal
                                    ↓
                            [Dead Letter Queue]
                            (disimpan untuk review)
```

---

## Kenapa DLQ penting?

Tanpa DLQ:
- Pesan yang gagal bisa menyebabkan consumer **macet** (blocked) → pesan-pesan berikutnya
  juga tidak diproses
- Data hilang karena tidak ada mekanisme recovery
- Sulit debug: tidak tahu pesan mana yang gagal dan kenapa

Dengan DLQ:
- Consumer tidak macet — pesan bermasalah dipindahkan, yang lain tetap jalan
- Data tidak hilang — tersimpan di DLQ untuk diinvestigasi
- Bisa **reprocessing** — setelah bug diperbaiki, pesan di DLQ bisa diproses ulang

---

## Penyebab pesan masuk DLQ

| Penyebab | Contoh |
|---|---|
| **Format data salah** | Consumer dapat JSON yang tidak sesuai schema |
| **Business logic gagal** | Data NIK tidak ditemukan di sistem tujuan |
| **Sistem tujuan down** | Backend instansi sedang maintenance |
| **Timeout** | Consumer terlalu lama proses, melebihi batas waktu |
| **Dependency unavailable** | Database atau layanan yang dibutuhkan tidak bisa diakses |

---

## Di SPLP

Dari scope.md: *"mekanisme retry, pengelolaan Dead Letter Queue (DLQ), serta prosedur reprocessing pesan"*

Standar yang akan disusun mencakup:

**1. Kebijakan Retry**
Berapa kali mencoba sebelum kirim ke DLQ?
```
Retry 1: langsung
Retry 2: tunggu 30 detik
Retry 3: tunggu 5 menit
→ Setelah 3x gagal → masuk DLQ
```

**2. Struktur DLQ**
Biasanya satu topic = satu DLQ tersendiri:
```
topic: prod.dukcapil.kependudukan.v1
DLQ:   prod.dukcapil.kependudukan.v1.dlq
```

**3. Monitoring DLQ**
Dashboard Grafana akan menampilkan:
- Jumlah pesan di DLQ
- Tingkat kegagalan per instansi
- Alert kalau DLQ melebihi threshold tertentu

**4. Prosedur Reprocessing**
Setelah masalah diperbaiki, ada prosedur resmi untuk pindahkan pesan dari DLQ
kembali ke topic utama untuk diproses ulang.

---

## Contoh skenario di SPLP

Pemda Bandung subscribe ke data kependudukan Dukcapil.
Tiba-tiba sistem Pemda Bandung mengalami gangguan selama 2 jam.

- Dukcapil tetap kirim update ke Kafka (tidak tahu Pemda lagi down)
- Consumer Pemda Bandung gagal proses → retry → masih gagal → masuk DLQ
- Setelah sistem Pemda pulih, tim teknis reprocess pesan dari DLQ
- Semua update yang tertunda berhasil diproses — tidak ada data yang hilang

---

> **Lanjut ke:** [16 - Container & Kubernetes](16-container-kubernetes.md) — bagaimana
> semua komponen SPLP di-deploy dan dikelola di infrastruktur cloud.
