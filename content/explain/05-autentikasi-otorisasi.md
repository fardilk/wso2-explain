# 05 — Autentikasi vs Otorisasi

## Analogi sederhana

Bayangkan kamu masuk ke kantor:

- **Autentikasi** = Satpam cek KTP kamu → "Kamu memang si A, benar?"
- **Otorisasi** = Setelah masuk, kamu hanya boleh masuk ruangan tertentu → "Kamu boleh ke mana saja?"

Dua hal berbeda, tapi sering dipakai bersamaan.

---

## Autentikasi (Authentication)

**Membuktikan identitas: "Siapa kamu?"**

Sistem perlu tahu apakah kamu benar-benar yang kamu klaim.

Cara membuktikan identitas:
| Cara | Contoh |
|---|---|
| Something you know | Password, PIN |
| Something you have | Token OTP, kartu fisik |
| Something you are | Sidik jari, wajah |

**Multi-Factor Authentication (MFA)** = gabungan minimal 2 cara di atas.
Di SPLP, VPN menggunakan MFA sebelum akses diberikan.

---

## Otorisasi (Authorization)

**Menentukan hak akses: "Boleh apa kamu?"**

Setelah sistem tahu kamu adalah si A, sistem perlu tahu si A boleh akses apa.

Contoh:
- Admin SPLP → bisa kelola semua tenant
- Operator Pemda Bandung → hanya bisa akses API yang sudah di-subscribe Pemda Bandung
- Dukcapil (penyedia API) → bisa manage API mereka sendiri, tapi tidak bisa lihat API milik Kemenkeu

---

## Urutan prosesnya

```
Request masuk
     |
     v
[1. Autentikasi]
"Token JWT ini valid? Dari siapa?"
     |
     v
[2. Otorisasi]
"Boleh akses endpoint ini tidak?"
     |
     v
[Lanjut atau Tolak]
```

Kalau autentikasi gagal → error **401 Unauthorized** ("kamu siapa?")
Kalau otorisasi gagal → error **403 Forbidden** ("kamu tidak boleh akses ini")

---

## Di SPLP

| Komponen | Tanggung jawab |
|---|---|
| **WSO2 Identity Server** | Autentikasi terpusat (SSO) |
| **WSO2 Key Manager** | Buat dan validasi token OAuth2/JWT |
| **API Gateway** | Cek token di setiap request |
| **RBAC** | Atur hak akses berbasis peran |

---

> **Lanjut ke:** [06 - OAuth2, OIDC, JWT](06-oauth2-oidc-jwt.md) — standar teknis yang
> dipakai untuk implementasi autentikasi di SPLP.
