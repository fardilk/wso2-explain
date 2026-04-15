# 06 — OAuth2, OIDC, JWT

## Analogi sederhana

Bayangkan kamu mau nonton film di bioskop menggunakan kartu member:

1. Kamu tunjukkan kartu member ke loket (**OAuth2** — proses mendapat izin)
2. Loket verifikasi, lalu beri kamu tiket masuk (**JWT** — bukti izin yang bisa dibawa)
3. Petugas pintu cukup lihat tiket, tidak perlu tanya loket lagi (**JWT validation**)

**OIDC** adalah ekstensi OAuth2 yang juga menyertakan info "siapa kamu" di dalam tiket.

---

## OAuth2

**Open Authorization 2.0** — protokol standar untuk memberikan izin akses
tanpa berbagi password.

### Alur dasar OAuth2 di SPLP:

```
Aplikasi Pemda                Key Manager (WSO2)
      |                              |
      |  1. "Saya Pemda Bandung,     |
      |     ini client_id & secret"  |
      |----------------------------->|
      |                              |
      |  2. "OK, ini access token"   |
      |<-----------------------------|
      |                              |
      |  3. Pakai token ini ke       |
      |     API Gateway              |
      |---> [API Gateway] ----> [Backend]
```

Kenapa tidak kirim password langsung ke setiap API?
Karena kalau satu tempat kebobolan, password tidak bisa dipakai di tempat lain.
Token OAuth2 bisa dibatasi masa berlakunya dan scope aksesnya.

### Istilah penting di OAuth2:
| Istilah | Artinya |
|---|---|
| **Client ID** | Identitas aplikasi (seperti username aplikasi) |
| **Client Secret** | Password aplikasi |
| **Access Token** | Tiket akses yang berlaku sementara |
| **Refresh Token** | Tiket untuk minta access token baru tanpa login ulang |
| **Scope** | Batasan apa yang boleh dilakukan dengan token ini |
| **Grant Type** | Cara mendapat token (client credentials, authorization code, dll) |

---

## JWT (JSON Web Token)

JWT adalah **format token** yang paling umum dipakai sebagai access token OAuth2.

### Struktur JWT:
```
eyJhbGciOiJSUzI1NiJ9   ← Header (algoritma enkripsi)
.
eyJzdWIiOiJwZW1kYS1iYW5kdW5nIiwic2NvcGUiOiJhcGk6cmVhZCJ9  ← Payload (isi data)
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  ← Signature (tanda tangan digital)
```

Ketiganya dipisah tanda titik (`.`), di-encode Base64.

### Isi Payload JWT (contoh):
```json
{
  "sub": "pemda-bandung",          ← siapa pemilik token
  "iss": "https://splp.go.id",    ← siapa yang keluarkan token
  "exp": 1718000000,               ← kapan token kedaluwarsa
  "scope": "kependudukan:read",    ← boleh akses apa
  "iat": 1717996400                ← kapan token dibuat
}
```

### Keunggulan JWT:
- **Stateless** — server tidak perlu simpan session. Cukup verifikasi signature.
- **Self-contained** — semua info ada di dalam token itu sendiri.
- **Bisa diverifikasi offline** — tanpa harus tanya ke Key Manager lagi.

---

## OIDC (OpenID Connect)

OIDC adalah lapisan di atas OAuth2 yang menambahkan **informasi identitas pengguna**.

Kalau OAuth2 hanya bilang "kamu boleh akses ini", OIDC juga bilang "dan kamu adalah si A".

OIDC menambahkan satu token lagi: **ID Token** yang berisi:
```json
{
  "sub": "user-12345",
  "name": "Budi Santoso",
  "email": "budi@pemda-bandung.go.id",
  "preferred_username": "budi.santoso"
}
```

Di SPLP, OIDC dipakai untuk **Single Sign-On (SSO)** — login sekali, dapat akses ke
semua sistem.

---

## Ringkasan hubungan ketiganya

```
OAuth2 = protokol "mendapat izin"
  └── JWT = format token yang dipakai
  └── OIDC = ekstensi OAuth2 yang tambahkan info identitas
```

---

> **Lanjut ke:** [07 - SSO](07-sso.md) — bagaimana OIDC dipakai untuk login terpusat
> di seluruh ekosistem SPLP.
