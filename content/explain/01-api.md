# 01 — API

## Analogi sederhana

Bayangkan kamu di restoran. Kamu tidak langsung masuk ke dapur untuk ambil makanan —
kamu pesan lewat **pelayan**. Pelayan itu yang tahu cara berkomunikasi dengan dapur,
mengambil pesanan, dan mengantarkan hasilnya ke mejamu.

**API adalah pelayan itu.** Dia jadi perantara antara kamu (aplikasi yang minta data)
dan dapur (sistem yang punya data).

---

## Apa itu API?

API = **Application Programming Interface**

Secara teknis: API adalah sekumpulan aturan yang mendefinisikan bagaimana dua sistem
bisa saling berkomunikasi dan bertukar data.

Ketika aplikasi A butuh data dari sistem B, A tidak perlu tahu cara kerja internal B.
A cukup memanggil API yang disediakan B, dan B akan menjawab sesuai format yang disepakati.

### Contoh nyata:
- Aplikasi cuaca di HP-mu memanggil API BMKG untuk dapat data prakiraan hujan
- Aplikasi ojek online memanggil API Google Maps untuk tampilkan peta
- Situs e-commerce memanggil API bank untuk proses pembayaran

---

## Di SPLP, API dipakai untuk apa?

SPLP adalah platform **pertukaran data antar instansi pemerintah**. Setiap instansi
(Kementerian, Pemda, dll) punya sistem sendiri-sendiri. Supaya bisa saling berbagi data,
masing-masing instansi menyediakan API.

Contoh:
- Dukcapil punya API untuk cek data kependudukan (NIK, nama, alamat)
- Kemenkeu punya API untuk cek data NPWP
- Pemda ingin verifikasi warga → tinggal panggil API Dukcapil lewat SPLP

Tanpa API, Pemda harus kirim surat, tunggu, lalu terima data manual. Dengan API, prosesnya
bisa selesai dalam hitungan detik.

---

## Jenis-jenis API (yang relevan di SPLP)

| Jenis | Penjelasan singkat |
|---|---|
| **REST API** | Paling umum, pakai HTTP, format data JSON |
| **WebSocket** | Koneksi dua arah real-time (lihat file 14) |

---

## Istilah turunan yang akan sering muncul

- **Endpoint** — alamat spesifik dari sebuah API, misal `/api/v1/penduduk/cek-nik`
- **Request** — permintaan yang dikirim ke API
- **Response** — jawaban yang dikembalikan API
- **JSON** — format data yang paling umum dipakai API (mirip tabel/form, tapi untuk mesin)

---

> **Lanjut ke:** [02 - API Gateway](02-api-gateway.md) — setelah paham API, kita lihat
> siapa yang "mengatur" semua API ini agar rapi dan aman.
