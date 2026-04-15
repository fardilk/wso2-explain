# 03 — API Management (WSO2 APIM)

## Analogi sederhana

Kalau API Gateway itu satpam di pintu, maka **API Management** adalah seluruh sistem
pengelolaan gedung — mulai dari registrasi pengunjung tetap (tenant onboarding),
kartu akses (token), direktori lantai (katalog API), sampai laporan bulanan
siapa masuk ke mana (analytics).

---

## Apa itu API Management?

API Management adalah **sistem lengkap** untuk mengelola siklus hidup API, mulai dari:

1. **Desain & Pembuatan** — siapa yang membuat API, dengan format apa
2. **Publikasi** — API dipublikasikan ke katalog, bisa ditemukan oleh instansi lain
3. **Keamanan** — siapa yang boleh akses, dengan token apa
4. **Eksekusi** — request masuk, diproses, dikembalikan hasilnya
5. **Monitoring** — berapa kali dipakai, berapa yang gagal, latency berapa
6. **Pensiun** — API lama diganti versi baru, versi lama pelan-pelan dimatikan

---

## Komponen WSO2 APIM di SPLP

```
┌─────────────────────────────────────────────┐
│              WSO2 API Manager               │
│                                             │
│  ┌─────────────┐    ┌────────────────────┐  │
│  │API Publisher│    │  Developer Portal  │  │
│  │             │    │                    │  │
│  │ Tempat      │    │ Tempat instansi    │  │
│  │ instansi    │    │ lain daftar &      │  │
│  │ daftarkan   │    │ langganan API      │  │
│  │ API mereka  │    │                    │  │
│  └─────────────┘    └────────────────────┘  │
│                                             │
│  ┌─────────────┐    ┌────────────────────┐  │
│  │ API Gateway │    │   Key Manager      │  │
│  │             │    │                    │  │
│  │ Eksekusi    │    │ Kelola token,      │  │
│  │ semua       │    │ OAuth2, JWT        │  │
│  │ request     │    │                    │  │
│  └─────────────┘    └────────────────────┘  │
└─────────────────────────────────────────────┘
```

### API Publisher
Dipakai oleh **penyedia data** (misal: Dukcapil, Kemenkeu).
- Upload definisi API (format OpenAPI/Swagger)
- Atur kebijakan: siapa yang boleh akses, rate limit berapa
- Publikasikan ke katalog

### Developer Portal
Dipakai oleh **pengguna data** (misal: Pemda, Kementerian lain).
- Cari API yang tersedia di katalog
- Daftar/subscribe ke API yang dibutuhkan
- Dapat credential (client ID, secret) untuk memanggil API
- Bisa test endpoint langsung dari portal

### API Gateway
Komponen yang **menjalankan** semua kebijakan saat request datang.
(Sudah dijelaskan detail di file 02)

### Key Manager
- Mengelola proses login dan pembuatan token OAuth2/JWT
- Validasi token saat request masuk ke Gateway
- Terhubung ke Identity Server untuk autentikasi pengguna

---

## Alur lengkap di SPLP

```
Pemda mau pakai API Dukcapil:

1. Dukcapil daftar API di Publisher → API tersedia di katalog
2. Pemda lihat katalog di Developer Portal → subscribe ke API Dukcapil
3. Pemda dapat client_id & client_secret
4. Pemda minta token ke Key Manager (pakai client_id + secret)
5. Key Manager validasi → keluarkan JWT token
6. Pemda kirim request ke API Gateway dengan token di header
7. Gateway validasi token → teruskan ke backend Dukcapil
8. Dukcapil balas → Gateway teruskan ke Pemda
```

---

## Fitur tambahan yang dikerjakan di proyek SPLP

Dari scope.md, fitur yang akan dikembangkan di WSO2 APIM:

| Fitur | Penjelasan singkat |
|---|---|
| WebSocket (WS/WSS) | Dukungan koneksi real-time dua arah |
| Anomaly Detection | Deteksi lonjakan trafik atau pola akses mencurigakan |
| Portal Katalog API | Pencarian, kategorisasi, filter API |
| Modul Permintaan Data | Instansi bisa request API baru via ticketing |

---

> **Lanjut ke:** [05 - Autentikasi vs Otorisasi](05-autentikasi-otorisasi.md) — sebelum
> ngerti OAuth2 dan JWT, penting pahami dulu bedanya "siapa kamu" vs "boleh apa kamu".
