# 17 — Load Balancer & High Availability

## Analogi sederhana

**Load Balancer** = kasir supermarket yang atur antrian. Kalau satu kasir penuh,
arahkan pelanggan ke kasir lain yang lebih kosong. Semua kasir melayani hal yang sama —
pelanggan tidak perlu tahu kasir mana yang akhirnya melayani mereka.

**High Availability** = supermarket yang punya backup generator. Kalau listrik mati,
toko tetap buka — pelanggan tidak perlu pulang dan balik lagi besok.

---

## Load Balancer

Load Balancer = komponen yang **mendistribusikan trafik** secara merata ke beberapa
server/instance.

### Tanpa Load Balancer:
```
Semua 10.000 request/detik → [Server A] → Server A overload, crash
```

### Dengan Load Balancer:
```
10.000 request/detik → [Load Balancer]
                              ├── 3.333 req → [Server A]
                              ├── 3.333 req → [Server B]
                              └── 3.334 req → [Server C]
```

### Algoritma Load Balancing:
| Algoritma | Cara kerja |
|---|---|
| **Round Robin** | Giliran — A, B, C, A, B, C, dst |
| **Least Connections** | Arahkan ke server dengan koneksi paling sedikit |
| **IP Hash** | Satu IP selalu ke server yang sama (untuk sticky session) |

### Di SPLP
Load Balancer dipakai untuk:
- Distribusi trafik ke API Gateway (multiple instance)
- Distribusi trafik WebSocket (dengan sticky session)
- Frontend portal dan dashboard

---

## High Availability (HA)

HA = desain sistem yang memastikan **tidak ada single point of failure** —
sistem tetap jalan walau sebagian komponen bermasalah.

### Konsep Single Point of Failure (SPOF):
```
SPOF (berbahaya):
[Client] → [Satu-satunya Gateway] → [Backend]
           ^
           Kalau ini mati → semua down

HA (aman):
[Client] → [Load Balancer] → [Gateway 1]
                           → [Gateway 2]  ← satunya down? satunya lagi tetap jalan
                           → [Gateway 3]
```

### Target HA: uptime percentage

| SLA | Downtime per tahun |
|---|---|
| 99% | ~87 jam |
| 99.9% | ~8.7 jam |
| 99.99% | ~52 menit |
| 99.999% (five nines) | ~5 menit |

Sistem pemerintahan biasanya targetkan minimal 99.9%.

---

## Cara mencapai HA di SPLP

| Komponen | Cara HA |
|---|---|
| **API Gateway** | Multiple instance + Load Balancer |
| **Kafka** | Replikasi partisi + multiple broker |
| **Kubernetes** | 3 master node (control plane redundant) |
| **Database** | Primary-replica setup |
| **Identity Server** | Multiple node dengan session sharing |

### Active-Active vs Active-Passive:
- **Active-Active** = semua node melayani trafik sekarang. Lebih efisien, lebih kompleks.
- **Active-Passive** = satu node aktif, satu standby. Standby langsung ambil alih kalau aktif mati.

---

## Capacity Planning

Dari scope.md ada pekerjaan "Analisis Kapasitas Infrastruktur" — ini adalah proses
menghitung kebutuhan resource (CPU, RAM, storage, network) berdasarkan:

- Jumlah instansi pengguna (tenant)
- Target throughput (berapa transaksi/detik)
- Kebutuhan replikasi Kafka
- Pertumbuhan volume log
- Beban monitoring

Tujuan: sistem tidak kekurangan resource saat trafik naik, tapi juga tidak boros
resource saat trafik rendah.

---

> **Lanjut ke:** [18 - Staging vs Production](18-staging-production.md) — kenapa
> perlu dua lingkungan berbeda sebelum sistem bisa dipakai instansi.
