# Daftar Istilah Teknis SPLP

Semua istilah di bawah ini muncul di scope.md dan perlu kamu pahami untuk bisa
mengikuti diskusi teknis proyek SPLP.

Urutan baca: dari atas ke bawah — setiap topik membangun pemahaman untuk topik berikutnya.

---

## Fondasi (baca dulu)
- [01 - API](01-api.md) — apa itu API, kenapa ada
- [02 - API Gateway](02-api-gateway.md) — pintu masuk tunggal untuk semua permintaan
- [03 - API Management](03-api-management.md) — sistem lengkap kelola API (WSO2 APIM)
- [04 - HTTP & HTTPS](04-http-https.md) — protokol komunikasi web

## Keamanan & Identitas
- [05 - Autentikasi vs Otorisasi](05-autentikasi-otorisasi.md) — perbedaan "siapa kamu" vs "boleh apa"
- [06 - OAuth2, OIDC, JWT](06-oauth2-oidc-jwt.md) — standar login modern
- [07 - SSO (Single Sign-On)](07-sso.md) — login sekali, akses semua
- [08 - RBAC](08-rbac.md) — hak akses berbasis peran
- [09 - mTLS](09-mtls.md) — saling verifikasi identitas antar server
- [10 - WAF & Rate Limiting](10-waf-rate-limiting.md) — tameng serangan web
- [11 - SIEM & IDS (Wazuh)](11-siem-ids-wazuh.md) — sistem deteksi ancaman
- [12 - VPN](12-vpn.md) — terowongan aman ke portal

## Data & Messaging
- [13 - Message Broker & Kafka](13-message-broker-kafka.md) — sistem kirim data asinkron
- [14 - WebSocket (WS/WSS)](14-websocket.md) — koneksi dua arah real-time
- [15 - Dead Letter Queue (DLQ)](15-dlq.md) — tempat pesan yang gagal terkirim

## Infrastruktur
- [16 - Container & Kubernetes](16-container-kubernetes.md) — cara menjalankan aplikasi di cloud
- [17 - Load Balancer & High Availability](17-load-balancer-ha.md) — sistem tidak boleh mati
- [18 - Staging vs Production](18-staging-production.md) — lingkungan uji vs lingkungan nyata

## Monitoring
- [19 - Observability (Grafana, Loki, Prometheus)](19-observability.md) — cara memantau sistem
- [20 - Distributed Tracing & Jaeger](20-distributed-tracing-jaeger.md) — lacak perjalanan satu permintaan
