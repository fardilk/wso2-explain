# SPLP Knowledge Base

Selamat datang! Ini adalah panduan belajar **WSO2 dan ekosistem SPLP** (Sistem Pertukaran Layanan Pemerintah) dari nol.

## Apa itu SPLP?

SPLP adalah platform interoperabilitas data antar instansi pemerintah Indonesia yang dikelola Kementerian Komdigi. Platform ini menghubungkan ratusan instansi pemerintah agar bisa saling bertukar data secara aman dan efisien.

## Arsitektur Sistem

| Komponen | Produk | Fungsi |
|---|---|---|
| **API Gateway** | WSO2 APIM | Routing, security, throttling |
| **Identity Server** | WSO2 IS | SSO, autentikasi terpusat |
| **Message Broker** | Apache Kafka | Pertukaran data asinkron |
| **Monitoring** | Grafana + Loki + ClickHouse | Observabilitas & dashboard |
| **Tracing** | Jaeger | Distributed tracing |
| **Security** | Wazuh (SIEM/IDS), ModSecurity (WAF) | Deteksi ancaman |
| **VPN** | OpenVPN / WireGuard | Akses aman portal |
| **Orkestrasi** | Kubernetes | Container orchestration |

## Mulai dari Sini

Kalau kamu baru pertama kali, mulai dari [Glosarium Teknis](/explain/00-index) — penjelasan 20 istilah teknis yang perlu kamu pahami, lengkap dengan analogi sehari-hari.

Urutan yang disarankan:

1. [API](/explain/01-api) — dasar dari segalanya
2. [API Gateway](/explain/02-api-gateway) — pintu masuk semua request
3. [API Management](/explain/03-api-management) — sistem lengkap kelola API
4. [HTTP & HTTPS](/explain/04-http-https) — protokol komunikasi
5. Lanjut ke topik Keamanan, Messaging, dan Infrastruktur
