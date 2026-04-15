# 07 — SSO (Single Sign-On)

## Analogi sederhana

Bayangkan kamu punya kartu all-access di kampus. Dengan satu kartu, kamu bisa masuk
perpustakaan, lab komputer, kantin, dan gym — tanpa harus daftar akun terpisah di
masing-masing tempat.

**SSO = sistem login satu kali, akses semua.**

---

## Apa itu SSO?

Single Sign-On memungkinkan pengguna **login sekali** ke Identity Server terpusat,
lalu bisa mengakses berbagai sistem tanpa login ulang.

### Tanpa SSO:
```
User → login ke Portal SPLP (username + password)
User → login ke API Management (username + password lagi)
User → login ke Dashboard Monitoring (username + password lagi)
User → login ke sistem instansi (username + password lagi)
```
4 sistem = 4 akun yang perlu diingat dan dikelola.

### Dengan SSO:
```
User → login SEKALI ke Identity Server (WSO2 IS)
         ↓
User sudah bisa akses:
  - Portal SPLP  ✓
  - API Management  ✓
  - Dashboard Monitoring  ✓
  - Sistem instansi  ✓
```

---

## Cara kerja SSO (konsep)

```
1. User buka Portal SPLP
2. Portal redirect ke Identity Server: "Tolong login dulu"
3. User masukkan username + password di Identity Server
4. Identity Server keluarkan ID Token (OIDC)
5. Portal terima token, user bisa masuk
6. User buka API Management
7. API Management cek Identity Server: "Token ini masih valid?"
8. Identity Server konfirmasi: "Ya, valid, ini si Budi dari Pemda Bandung"
9. User langsung masuk — tidak perlu login ulang
```

---

## Di SPLP, SSO dipakai untuk apa?

**WSO2 Identity Server (IS)** adalah komponen yang mengelola SSO di SPLP.

Integrasi yang dilakukan:
- Autentikasi **API Management** → lewat WSO2 IS
- Autentikasi **Message Broker (Kafka)** → lewat WSO2 IS
- Login **portal manajemen** → lewat WSO2 IS
- Akses **VPN** → terintegrasi dengan WSO2 IS

Semua instansi pengguna SPLP (tenant) menggunakan satu sistem identitas terpusat.
Ini penting karena SPLP punya banyak instansi pengguna — tidak mungkin kelola akun
terpisah di setiap komponen.

---

## Keuntungan SSO di konteks pemerintahan

| Masalah tanpa SSO | Solusi dengan SSO |
|---|---|
| Admin kelola ratusan akun terpisah | Satu sistem identitas terpusat |
| Kalau user resign, perlu matikan akun di banyak tempat | Matikan di IS → otomatis blokir semua akses |
| User lupa password di mana-mana | Reset sekali di IS |
| Audit siapa akses apa → sulit | Satu log terpusat |

---

> **Lanjut ke:** [08 - RBAC](08-rbac.md) — setelah login lewat SSO, bagaimana sistem
> tahu siapa boleh akses apa?
