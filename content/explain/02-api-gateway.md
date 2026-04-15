# 02 — API Gateway

## Analogi sederhana

Bayangkan sebuah gedung kantor pemerintahan besar. Semua pengunjung **wajib** lewat
satu pintu utama dengan satpam. Satpam itu yang:
- Cek identitas (kamu boleh masuk atau tidak?)
- Arahkan ke lantai yang benar (kamu mau ke bagian mana?)
- Catat siapa saja yang masuk dan keluar
- Batasi jumlah orang yang bisa masuk bersamaan

**API Gateway adalah satpam itu** — pintu masuk tunggal untuk semua request ke sistem.

---

## Apa itu API Gateway?

API Gateway adalah komponen yang duduk di depan semua backend service. Setiap request
dari luar (aplikasi client, instansi lain) harus melewatinya dulu.

```
[Instansi / Aplikasi]
        |
        v
  [ API Gateway ]   ← satu pintu masuk
     /    |    \
    v     v     v
 [Svc A][Svc B][Svc C]   ← berbagai backend service
```

---

## Apa saja yang dilakukan API Gateway?

### 1. Routing
Mengarahkan request ke service yang tepat.
> Request ke `/kependudukan/*` → diteruskan ke service Dukcapil
> Request ke `/pajak/*` → diteruskan ke service Kemenkeu

### 2. Security Enforcement
Memastikan setiap request sudah terautentikasi dan terautorisasi.
> "Token JWT-mu valid tidak? Boleh akses endpoint ini tidak?"

### 3. Rate Limiting & Throttling
Membatasi jumlah request agar satu pihak tidak bisa membanjiri sistem.
> "Instansi X maksimal 1000 request per menit. Lebih dari itu, tolak dulu."

### 4. Request/Response Mediation
Bisa mengubah format request/response jika diperlukan.
> Instansi A kirim format XML → Gateway ubah jadi JSON sebelum diteruskan ke backend

### 5. Logging
Mencatat semua transaksi yang melewatinya untuk keperluan audit dan monitoring.

---

## Di SPLP, API Gateway-nya apa?

SPLP menggunakan **WSO2 API Manager (APIM)** sebagai API Gateway.

WSO2 APIM punya beberapa sub-komponen:
- **API Gateway** — yang menerima dan mem-proxy semua request
- **API Publisher** — tempat pengelola instansi mendaftarkan API mereka
- **Developer Portal** — tempat instansi lain bisa "langganan" dan pakai API
- **Key Manager** — yang mengelola token OAuth2/JWT

---

## Kenapa butuh API Gateway? Tidak bisa langsung panggil API?

Tanpa Gateway:
- Setiap instansi harus implementasi keamanan sendiri-sendiri → tidak konsisten
- Tidak ada satu tempat untuk monitoring semua transaksi
- Kalau mau ubah kebijakan, harus ubah di puluhan tempat

Dengan Gateway:
- Kebijakan keamanan, rate limit, logging → cukup atur di satu tempat
- Semua transaksi terpantau dan tercatat terpusat

---

> **Lanjut ke:** [03 - API Management](03-api-management.md) — API Gateway itu bagian dari
> sistem yang lebih besar bernama API Management.
