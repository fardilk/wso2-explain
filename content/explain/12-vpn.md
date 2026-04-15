# 12 — VPN (Virtual Private Network)

## Analogi sederhana

Bayangkan portal manajemen SPLP seperti **ruang server rahasia** di dalam gedung.
Orang luar tidak bisa langsung masuk — harus lewat koridor khusus bertuliskan
"Hanya untuk staf terotorisasi".

VPN adalah **koridor terenkripsi** itu. Walaupun kamu terhubung dari warnet atau
rumah, komunikasimu seolah-olah terjadi dari dalam jaringan internal yang aman.

---

## Apa itu VPN?

VPN = **Virtual Private Network**

Teknologi yang membuat koneksi **terenkripsi dan aman** antara perangkatmu dengan
jaringan tujuan, melalui internet publik.

```
[Laptop staf/tenant]
        |
        | Internet publik
        | (terenkripsi, tidak bisa dibaca siapa pun)
        |
        v
  [VPN Server SPLP]
        |
        | Jaringan internal SPLP
        |
        v
  [Portal Manajemen SPLP]
  [API Management Console]
  [Dashboard Monitoring]
```

Tanpa VPN, portal manajemen tidak bisa diakses sama sekali dari internet.
Dengan VPN, seolah-olah kamu di dalam jaringan SPLP.

---

## Topologi VPN di SPLP

Scope.md menyebut: **Client-to-Site VPN**

Artinya:
- **Client** = laptop/perangkat staf atau tenant
- **Site** = jaringan internal SPLP

Bukan Site-to-Site (yang menghubungkan dua jaringan kantor) —
ini khusus untuk akses individu ke portal.

---

## Opsi teknologi VPN yang disebut di scope.md

| Teknologi | Karakteristik |
|---|---|
| **OpenVPN** | Open source, battle-tested, banyak dipakai di enterprise pemerintah |
| **WireGuard** | Lebih modern, lebih cepat, kode lebih ringkas → lebih mudah diaudit |

---

## Keamanan tambahan: MFA di VPN

Dari scope.md: *"Multi-Factor Authentication (MFA) sebagai lapisan keamanan tambahan sebelum akses VPN diberikan"*

Jadi untuk konek VPN ke SPLP, tidak cukup hanya username + password:

```
1. Masukkan username + password VPN
2. + Verifikasi MFA (OTP dari aplikasi authenticator / SMS / email)
3. Baru koneksi VPN terbuka
```

Kalau password bocor, penyerang tetap tidak bisa konek karena tidak punya MFA.

---

## Pembatasan akses VPN

Scope.md menyebut: *"koneksi VPN hanya dapat mengakses endpoint portal manajemen tanpa akses ke infrastruktur lainnya"*

Ini disebut **Split Tunneling** + **ACL (Access Control List)**:
- User VPN tidak bisa browsing internet lewat VPN (tidak perlu)
- User VPN hanya bisa akses portal tertentu, tidak bisa akses seluruh infrastruktur SPLP

Prinsip **Least Privilege** berlaku juga di VPN.

---

## Alur onboarding VPN untuk tenant

Dari scope.md, akan ada SOP resmi:
1. Tenant ajukan permintaan akses VPN
2. Tim SPLP verifikasi dan setujui
3. Tenant dapat credential + panduan instalasi VPN client
4. Akses aktif dengan batas waktu dan scope yang ditentukan
5. Kalau masa kerjasama habis → akses dicabut

---

> **Lanjut ke:** [13 - Message Broker & Kafka](13-message-broker-kafka.md) — komponen
> besar berikutnya: sistem pertukaran data asinkron antar instansi.
