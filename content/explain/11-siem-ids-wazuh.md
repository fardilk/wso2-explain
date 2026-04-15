# 11 — SIEM & IDS (Wazuh)

## Analogi sederhana

**IDS** = Alarm keamanan gedung yang bunyi kalau ada yang masuk lewat jendela.

**SIEM** = Pusat keamanan yang mengumpulkan semua alarm dari semua gedung, menganalisis
polanya, dan kasih laporan: "Tadi malam ada 3 percobaan masuk di gedung A, B, dan C —
ini kemungkinan serangan terkoordinasi."

---

## IDS (Intrusion Detection System)

IDS = sistem yang **mendeteksi** aktivitas mencurigakan di jaringan atau server.

### Cara kerja:
- Monitor lalu lintas jaringan dan log sistem secara real-time
- Cocokkan dengan pola serangan yang diketahui (signature-based)
- Deteksi anomali dari baseline normal (anomaly-based)
- Kirim alert ke tim keamanan

### Catatan: IDS vs IPS
| Sistem | Aksi |
|---|---|
| **IDS** (Detection) | Hanya deteksi dan alert |
| **IPS** (Prevention) | Deteksi dan langsung blokir otomatis |

Di SPLP, Wazuh bisa dikonfigurasi sebagai IPS dengan **active response** — otomatis
blokir IP di firewall.

---

## SIEM (Security Information and Event Management)

SIEM = sistem yang **mengumpulkan, mengkorelasikan, dan menganalisis** log keamanan
dari seluruh komponen infrastruktur.

### Sumber data yang dikumpulkan SIEM:
```
Log dari:
  - API Gateway (siapa request apa)
  - Server/OS (login, perubahan file)
  - Firewall (koneksi yang diblokir)
  - Aplikasi (error, akses denied)
  - WAF (serangan yang dideteksi)
  
    → dikumpulkan ke SIEM
    → dianalisis & dikorelasikan
    → alert kalau ada pola mencurigakan
```

### Contoh korelasi SIEM:
- Satu IP mencoba login gagal 50x dalam 5 menit → alert brute force
- Request ke endpoint sensitif dari lokasi baru yang tidak biasa → alert anomali
- Volume data transfer tiba-tiba sangat besar jam 3 pagi → alert data exfiltration

---

## Wazuh

Wazuh adalah platform **open-source SIEM/IDS** yang dipakai di SPLP.

### Komponen Wazuh:
```
[Wazuh Agent]        [Wazuh Agent]        [Wazuh Agent]
(di setiap server)   (di API Gateway)     (di Kafka node)
       |                    |                    |
       └────────────────────┴────────────────────┘
                            |
                     [Wazuh Manager]
                   (analisis & korelasi)
                            |
                     [Wazuh Indexer]
                   (simpan data log)
                            |
                     [Wazuh Dashboard]
                   (visualisasi di Grafana)
```

### Apa yang dilakukan Wazuh di SPLP:
- **File Integrity Monitoring** — deteksi kalau ada file konfigurasi yang berubah tidak resmi
- **Log Analysis** — analisis log dari semua komponen
- **Vulnerability Detection** — cek apakah ada komponen yang punya kerentanan diketahui
- **Active Response** — kalau ada IP yang terdeteksi menyerang, otomatis blokir di firewall

---

## Kaitannya dengan kepatuhan (SMKI)

Dari scope.md: *"Pemetaan kontrol keamanan sesuai Peraturan BSSN No. 4 Tahun 2021 dan ISO 27001"*

SIEM/IDS seperti Wazuh adalah **persyaratan** dari standar keamanan informasi pemerintahan —
sistem harus bisa mendeteksi dan merespons insiden keamanan, dan semua aktivitas harus
tercatat untuk audit.

---

> **Lanjut ke:** [12 - VPN](12-vpn.md) — akses aman ke portal manajemen SPLP.
