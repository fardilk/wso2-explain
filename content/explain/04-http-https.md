# 04 — HTTP & HTTPS

## Analogi sederhana

HTTP itu seperti **surat lewat pos biasa** — isi suratnya bisa dibaca siapa saja
yang memegang surat itu di tengah jalan.

HTTPS itu seperti **surat dalam amplop tersegel + dikunci** — hanya pengirim dan
penerima yang bisa baca isinya.

---

## Apa itu HTTP?

HTTP = **HyperText Transfer Protocol**

Aturan/bahasa yang dipakai komputer untuk berkomunikasi lewat internet.
Setiap kali kamu buka website atau aplikasi memanggil API, di balik layar
terjadi percakapan HTTP.

### Struktur percakapan HTTP:

**Request (dari client):**
```
GET /api/penduduk/12345678  ← method + endpoint
Host: api.dukcapil.go.id
Authorization: Bearer eyJhbGci...  ← token
```

**Response (dari server):**
```
200 OK  ← status code
Content-Type: application/json

{"nama": "Budi Santoso", "nik": "12345678", ...}
```

### HTTP Methods yang sering muncul:
| Method | Artinya |
|---|---|
| GET | Minta/ambil data |
| POST | Kirim/buat data baru |
| PUT | Update data |
| DELETE | Hapus data |

### HTTP Status Codes:
| Kode | Artinya |
|---|---|
| 200 | Sukses |
| 201 | Berhasil dibuat |
| 400 | Request kamu salah |
| 401 | Belum login / token invalid |
| 403 | Login tapi tidak punya izin |
| 404 | Data tidak ditemukan |
| 500 | Error di server |

---

## Apa itu HTTPS?

HTTPS = HTTP + **S**ecure

Komunikasi yang sama persis dengan HTTP, tapi **dienkripsi** menggunakan TLS
(Transport Layer Security). Artinya kalau ada yang "nguping" di tengah jaringan,
mereka hanya lihat data acak yang tidak bisa dibaca.

Di SPLP, **semua komunikasi pakai HTTPS** — data pemerintah tidak boleh lewat
jaringan tanpa enkripsi.

---

## Di SPLP, HTTP/HTTPS relevan di mana?

- Semua API yang melewati WSO2 Gateway pakai HTTPS
- WebSocket juga punya versi aman: **WSS** (WebSocket Secure) = WebSocket + TLS
- Konfigurasi port: HTTP biasanya port 80, HTTPS port 443, WebSocket port terpisah

---

> **Lanjut ke:** [05 - Autentikasi vs Otorisasi](05-autentikasi-otorisasi.md)
