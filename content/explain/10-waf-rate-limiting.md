# 10 — WAF & Rate Limiting

## Analogi sederhana

**WAF** = Satpam yang bisa kenali dan blokir orang yang datang dengan niat jahat
(misalnya bawa senjata tersembunyi atau pakai teknik social engineering).

**Rate Limiting** = Peraturan "satu orang maksimal 10 kali masuk kantor per hari"
untuk mencegah satu orang memblokir antrian semua orang.

---

## WAF (Web Application Firewall)

WAF = lapisan keamanan yang **menganalisis isi** setiap request HTTP dan memblokir
yang terlihat berbahaya.

### Apa yang dilindungi WAF?

WAF dirancang untuk mencegah **OWASP Top 10** — 10 kerentanan paling umum di aplikasi web:

| # | Serangan | Contoh sederhana |
|---|---|---|
| 1 | SQL Injection | `SELECT * FROM users WHERE id='1 OR 1=1'` |
| 2 | Broken Authentication | Brute force password |
| 3 | Sensitive Data Exposure | Data sensitif tidak dienkripsi |
| 4 | XXE | Manipulasi file XML untuk akses file server |
| 5 | Broken Access Control | Akses data orang lain dengan ubah ID di URL |
| 6 | Security Misconfiguration | Port terbuka, default password |
| 7 | XSS | Inject script jahat ke halaman web |
| 8 | Insecure Deserialization | Manipulasi objek serialized |
| 9 | Using Components with Known Vulnerabilities | Library lama yang ada bug |
| 10 | Insufficient Logging | Serangan tidak terdeteksi karena tidak ada log |

### WAF di SPLP

Di SPLP menggunakan **ModSecurity** yang dipasang di Nginx (web server).

```
Internet → [Nginx + ModSecurity (WAF)] → [API Gateway] → [Backend]
```

WAF akan:
- Analisis setiap request yang masuk
- Cocokkan dengan rule serangan yang diketahui
- Blokir dan log request yang mencurigakan
- Alert ke tim keamanan kalau ada pola serangan

---

## Rate Limiting & Throttling

Dua istilah yang sering dipakai bergantian, tapi ada bedanya:

### Rate Limiting
Membatasi **jumlah request** dalam periode waktu tertentu.

```
Instansi A: maksimal 1000 request per menit
```
Kalau melebihi → request ditolak (HTTP 429 Too Many Requests)

### Throttling
Lebih halus dari rate limiting — request tidak langsung ditolak, tapi
**diperlambat** (dibatasi kecepatan prosesnya).

### Di SPLP, kenapa perlu Rate Limiting?

1. **Fairness** — satu instansi tidak bisa monopoli resource
2. **Perlindungan DDoS** — serangan banjir request dari satu sumber → diblokir otomatis
3. **Proteksi backend** — kalau tiba-tiba ada lonjakan, backend tidak langsung kewalahan

### Adaptive Rate Limiting
Dari scope.md disebutkan *"rate limiting adaptif"* — artinya limit bisa **berubah otomatis**
berdasarkan kondisi sistem atau tingkat anomali yang terdeteksi.

```
Normal: 1000 req/menit untuk semua
Terdeteksi serangan dari IP X: otomatis turunkan limit IP X ke 10 req/menit
```

---

## Hubungan WAF dan Rate Limiting di SPLP

```
Request masuk
     |
     v
[ModSecurity WAF]
"Ini berbahaya? Ada injeksi? Malformed request?"
     |
     ↓ Lolos
[API Gateway - Rate Limiting]
"Sudah berapa request instansi ini hari ini?"
     |
     ↓ Lolos
[Autentikasi & Otorisasi]
     |
     ↓ Lolos
[Backend Service]
```

---

> **Lanjut ke:** [11 - SIEM & IDS (Wazuh)](11-siem-ids-wazuh.md) — sistem yang
> mendeteksi ancaman di tingkat infrastruktur (bukan hanya aplikasi).
