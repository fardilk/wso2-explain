# 14 — WebSocket (WS/WSS)

## Analogi sederhana

**HTTP biasa** = surat-menyurat. Kamu kirim surat, tunggu balasan. Untuk kirim lagi,
kamu harus kirim surat baru.

**WebSocket** = telepon. Begitu sambung, koneksi tetap terbuka. Kamu bisa ngobrol
dua arah kapan saja tanpa perlu "dial" ulang setiap kali.

---

## HTTP vs WebSocket

### HTTP (Request-Response):
```
Client → "Apa status order saya?"          → Server
Client ←  "Status: Diproses"               ← Server
(koneksi ditutup)

Client → "Apa status order saya sekarang?" → Server (harus request lagi)
Client ←  "Status: Dikirim"                ← Server
(koneksi ditutup lagi)
```

### WebSocket (Full-duplex):
```
Client ←→ Server  (koneksi terbuka terus)
    Server → "Status berubah: Diproses"
    Server → "Status berubah: Dikirim"
    Server → "Status berubah: Tiba"
    Client → "OK, tutup koneksi"
```

Dengan WebSocket, **server bisa inisiatif kirim data** ke client tanpa menunggu
client bertanya. Ini yang disebut **real-time push**.

---

## WS vs WSS

| Protokol | Keterangan |
|---|---|
| **WS** | WebSocket biasa (tidak terenkripsi) |
| **WSS** | WebSocket Secure = WebSocket + TLS (terenkripsi) |

Di SPLP, wajib menggunakan **WSS** — sama seperti HTTPS wajib dipakai.

---

## Di SPLP, WebSocket dipakai untuk apa?

Dari scope.md, salah satu pekerjaan utama adalah **"Implementasi dan Optimalisasi
Dukungan WebSocket (WS/WSS) pada API Management"**.

Use case WebSocket di konteks SPLP:
- Notifikasi real-time ke instansi (misal: "ada update data yang tersedia")
- Live dashboard yang update otomatis tanpa refresh
- Streaming data antar sistem yang butuh latency rendah

---

## Tantangan teknis WebSocket di SPLP

Dari scope.md, beberapa hal yang perlu dikonfigurasi khusus:

### 1. Port terpisah
WebSocket menggunakan port berbeda dari HTTP/HTTPS (misal port 9099 atau 8099),
bukan port 443. Perlu diatur di:
- Firewall
- Load Balancer
- Ingress Controller (Kubernetes)

### 2. Konfigurasi Load Balancer
HTTP biasa: setiap request bisa ke server mana saja.
WebSocket: koneksi terbuka lama dan harus tetap ke server yang **sama**.
Load Balancer perlu dikonfigurasi untuk **sticky sessions** (pinning koneksi ke satu server).

### 3. Timeout
Load Balancer biasanya punya timeout untuk koneksi idle. WebSocket perlu timeout
yang jauh lebih panjang, atau mekanisme **heartbeat** agar koneksi tidak diputus.

### 4. Ingress Controller (Kubernetes)
Ingress biasa tidak langsung mendukung WebSocket — perlu anotasi tambahan:
```yaml
nginx.ingress.kubernetes.io/proxy-read-timeout: "3600"
nginx.ingress.kubernetes.io/proxy-send-timeout: "3600"
```

---

> **Lanjut ke:** [15 - Dead Letter Queue](15-dlq.md) — bagaimana sistem menangani
> pesan Kafka yang gagal diproses.
