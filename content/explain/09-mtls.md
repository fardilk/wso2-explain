# 09 — mTLS (Mutual TLS)

## Analogi sederhana

Kalau HTTPS biasa itu seperti kamu telepon ke bank — bank membuktikan identitasnya
("ya ini benar call center BCA"), tapi bank tidak membuktikan identitasmu (siapa saja
bisa telepon).

**mTLS seperti dua orang yang saling tunjukkan KTP** — keduanya membuktikan
identitas masing-masing sebelum percakapan dimulai.

---

## TLS vs mTLS

### TLS (biasa) — satu arah:
```
Client → "Kamu benar server splp.go.id?"
Server → "Ya, ini sertifikat saya" ✓
Client percaya server → koneksi terenkripsi dibuat
```
Server diverifikasi, tapi client tidak diverifikasi.

### mTLS (Mutual) — dua arah:
```
Client → "Kamu benar server splp.go.id?"
Server → "Ya, ini sertifikat saya. Kamu siapa?"
Client → "Saya Pemda Bandung, ini sertifikat saya"
Server verifikasi sertifikat client → baru koneksi dibuat
```
Keduanya saling diverifikasi.

---

## Apa itu Sertifikat (Certificate)?

Sertifikat digital adalah seperti **KTP digital** untuk server atau aplikasi.
Dikeluarkan oleh Certificate Authority (CA) — pihak yang dipercaya untuk
memverifikasi identitas.

Sertifikat berisi:
- Identitas pemilik (siapa ini?)
- Public key (untuk enkripsi)
- Masa berlaku
- Tanda tangan CA (bukti sertifikat ini asli)

---

## Di SPLP, mTLS dipakai di mana?

Dari scope.md, mTLS diimplementasikan di dua tempat:

### 1. API Gateway (opsional)
Untuk instansi dengan kebutuhan keamanan tinggi, koneksi ke API Gateway bisa
menggunakan mTLS — bukan hanya token JWT.

### 2. Kafka (Message Broker) — wajib
```
Producer (pengirim pesan)
    |
    | mTLS → keduanya verifikasi sertifikat
    v
Kafka Broker
    |
    | mTLS
    v
Consumer (penerima pesan)
```

Setiap komponen yang terhubung ke Kafka harus punya sertifikat yang dikeluarkan
oleh CA terpusat SPLP. Tanpa sertifikat valid → koneksi ditolak.

---

## Manajemen sertifikat di SPLP

Dari scope.md: *"pengelolaan siklus hidup sertifikat keamanan mTLS"*

Ini termasuk:
- Pembuatan sertifikat untuk setiap tenant/instansi baru (onboarding)
- Pembaruan sertifikat sebelum kedaluwarsa
- Pencabutan sertifikat kalau tenant tidak aktif atau ada insiden keamanan

---

## Kenapa mTLS penting di konteks Kafka?

Kafka menyimpan semua pesan/data yang lewat SPLP. Kalau tidak ada autentikasi di level
koneksi, siapa saja di jaringan yang sama bisa:
- Baca pesan (eavesdrop)
- Inject pesan palsu
- Menghapus atau merusak data

mTLS memastikan hanya sistem yang sudah terverifikasi yang bisa terhubung ke Kafka.

---

> **Lanjut ke:** [10 - WAF & Rate Limiting](10-waf-rate-limiting.md) — lapisan keamanan
> di tingkat aplikasi web.
