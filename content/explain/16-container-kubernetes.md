# 16 — Container & Kubernetes

## Analogi sederhana

**Container** = Kontainer pengiriman barang di kapal. Apapun yang ada di dalamnya
(mesin, furniture, makanan) dibungkus rapi dalam kotak standar yang sama.
Kotak ini bisa dipindah ke kapal mana saja, truk mana saja — tidak perlu tahu
kondisi di luar kotak.

**Kubernetes** = Perusahaan logistik yang mengatur ribuan kontainer itu —
mana yang diletakkan di kapal mana, berapa jumlahnya, apa yang terjadi kalau
satu kontainer rusak, bagaimana scaling kalau pesanan meningkat.

---

## Container

Container = cara mengemas **aplikasi beserta semua dependensinya** dalam satu unit
yang bisa dijalankan di mana saja.

Masalah yang diselesaikan container:
> "Di laptop saya jalan, tapi di server production error!"

Dengan container, lingkungan (OS, library, config) ikut di-bundle bersama aplikasi.
Di laptop = di server = di mana saja.

### Docker
Teknologi paling umum untuk membuat container. Setiap komponen SPLP
(WSO2 APIM, Kafka, Grafana, dll) dijalankan sebagai container Docker.

```
┌──────────────────────────────┐
│         Container            │
│  ┌────────────────────────┐  │
│  │  Aplikasi (WSO2 APIM)  │  │
│  ├────────────────────────┤  │
│  │  Dependencies (Java)   │  │
│  ├────────────────────────┤  │
│  │  Config                │  │
│  └────────────────────────┘  │
└──────────────────────────────┘
Bisa dijalankan di server mana saja
```

---

## Kubernetes (K8s)

Kubernetes = sistem **orkestrasi container** — mengatur, menjalankan, dan memantau
banyak container di banyak server sekaligus.

### Konsep utama Kubernetes:

**Node**
Server fisik/virtual tempat container dijalankan.

**Pod**
Unit terkecil di Kubernetes — satu atau lebih container yang berjalan bersama.
```
Pod WSO2-APIM = [container wsomanger] + [container agent]
```

**Deployment**
Mendefinisikan: "Saya mau jalankan 3 replika WSO2 API Manager"
Kubernetes yang urus gimana caranya.

**Service**
Cara pod diakses — memberi alamat tetap untuk pod yang bisa berubah-ubah.

**Ingress**
Mengatur bagaimana trafik dari luar masuk ke dalam cluster.
(Seperti resepsionis yang arahkan tamu ke departemen yang tepat.)

**Namespace**
Pemisahan logis dalam cluster — misal namespace untuk `staging` dan `production`.

---

## Arsitektur Kubernetes di SPLP

Dari scope.md: **"Kubernetes dengan 3 master, sisanya node"**

```
┌─────────────────────────────────────────────────────┐
│                   Kubernetes Cluster                 │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Master 1 │  │ Master 2 │  │ Master 3 │   ← High  │
│  │ (Control)│  │ (Control)│  │ (Control)│     Avail.│
│  └──────────┘  └──────────┘  └──────────┘          │
│                                                      │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐           │
│  │Node 1│  │Node 2│  │Node 3│  │Node 4│   ← Worker │
│  │ APIM │  │Kafka │  │Grfna │  │ IS   │     Nodes  │
│  └──────┘  └──────┘  └──────┘  └──────┘           │
└─────────────────────────────────────────────────────┘
```

3 Master node = High Availability control plane. Kalau satu master mati, dua lainnya
tetap bisa kelola cluster.

---

## Keuntungan Kubernetes untuk SPLP

| Fitur | Manfaat |
|---|---|
| **Auto-scaling** | Trafik naik → otomatis tambah replika |
| **Self-healing** | Pod crash → otomatis restart |
| **Rolling update** | Update aplikasi tanpa downtime |
| **Resource management** | Atur CPU/RAM per komponen |
| **Service discovery** | Komponen bisa saling temukan otomatis |

---

## Helm Chart

Cara mudah deploy aplikasi kompleks ke Kubernetes menggunakan **template**.
WSO2 menyediakan Helm Chart resmi untuk semua produknya — termasuk WSO2 APIM.

Dengan Helm, deploy seluruh stack WSO2 cukup dengan beberapa perintah, bukan
ratusan file YAML manual. 

Ini yang menarik, ntar kita bahas.

---

> **Lanjut ke:** [17 - Load Balancer & High Availability](17-load-balancer-ha.md) —
> bagaimana sistem memastikan tidak ada single point of failure.
