# 08 — RBAC (Role-Based Access Control)

## Analogi sederhana

Di sebuah rumah sakit:
- **Dokter** bisa lihat rekam medis pasien dan resepkan obat
- **Perawat** bisa lihat rekam medis, tapi tidak bisa resepkan obat
- **Bagian Keuangan** tidak bisa lihat rekam medis sama sekali, hanya bisa akses data tagihan
- **Admin** bisa kelola akun semua orang

Setiap orang punya **peran (role)**, dan peran itulah yang menentukan boleh akses apa.
Itulah RBAC.

---

## Apa itu RBAC?

RBAC = **Role-Based Access Control**

Sistem mengontrol akses berdasarkan **peran**, bukan berdasarkan individu satu per satu.

### Tanpa RBAC (atur per individu):
```
User A → boleh akses: API-1, API-3, Dashboard, Config
User B → boleh akses: API-1, API-3, Dashboard, Config
User C → boleh akses: API-1, API-3, Dashboard, Config
User D → boleh akses: API-2, Dashboard
```
Kalau ada 500 user, ini nightmare bro untuk dikelola.

### Dengan RBAC:
```
Role "API Admin" → boleh akses: API-1, API-3, Dashboard, Config
Role "Viewer"    → boleh akses: API-2, Dashboard

User A, B, C → assign ke role "API Admin"
User D → assign ke role "Viewer"
```
Mau ubah hak akses API Admin? Cukup ubah di satu role — berlaku ke semua user.

---

## Di SPLP, RBAC diterapkan di mana?

### Contoh struktur role di SPLP:

| Role | Siapa | Boleh apa |
|---|---|---|
| **Super Admin** | Tim Komdigi | Kelola semua tenant, semua API, semua config |
| **API Provider** | Instansi penyedia data (misal Dukcapil) | Publish dan kelola API milik instansi sendiri |
| **API Consumer** | Instansi pengguna data (misal Pemda) | Subscribe dan pakai API, tidak bisa publish |
| **Operator** | Staf teknis instansi | Monitoring dan troubleshoot, tidak bisa ubah config |

### Prinsip Least Privilege
Scope.md menyebut: *"setiap tenant hanya dapat mengakses dan mengelola sumber daya yang relevan dengan instansinya"*

Artinya Pemda Bandung tidak bisa lihat atau ubah API milik Pemda Surabaya.
Dukcapil tidak bisa lihat credential atau data langganan API milik Kemenkeu.

---

## Kaitannya dengan komponen lain di SPLP

```
WSO2 Identity Server → kelola role dan assignment user ke role
WSO2 API Manager → enforce role saat akses API
Kafka (Message Broker) → ACL (Access Control List) per topic sesuai role
```

---

## Kenapa penting?

Di SPLP ada banyak instansi pemerintah dengan data sensitif. RBAC memastikan:
- Data kependudukan Dukcapil tidak bisa diakses instansi yang tidak berhak
- Kesalahan konfigurasi operator tidak bisa merusak sistem produksi
- Kalau ada insiden, bisa audit siapa yang akses apa kapan

---

> **Lanjut ke:** [09 - mTLS](09-mtls.md) — selain token JWT, ada mekanisme keamanan
> lain di level koneksi jaringan: Mutual TLS.
