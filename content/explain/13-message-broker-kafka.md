# 13 — Message Broker & Kafka

## Analogi sederhana

Bayangkan sistem **kantor pos** antar instansi pemerintah.

**Tanpa kantor pos (komunikasi langsung):**
Kalau Pemda Bandung mau kirim data ke 10 kementerian, dia harus kirim langsung
ke masing-masing. Kalau satu kementerian sedang offline? Data hilang atau harus
kirim ulang.

**Dengan kantor pos (Message Broker):**
Pemda Bandung taruh pesan di kantor pos. Kantor pos simpan, lalu antar ke
masing-masing kementerian — kapan pun mereka siap terima. Pemda tidak perlu
tahu apakah penerima sedang online atau tidak.

---

## Apa itu Message Broker?

Message Broker = **perantara** yang menerima, menyimpan, dan mendistribusikan
pesan/data antar sistem secara **asinkron**.

### Sinkron vs Asinkron:

| | Sinkron (seperti API) | Asinkron (seperti Kafka) |
|---|---|---|
| Contoh | Telepon langsung | WhatsApp / email |
| Pengirim | Harus tunggu balasan | Kirim, langsung bisa lanjut |
| Penerima harus online? | Ya | Tidak |
| Kalau penerima down? | Request gagal | Pesan ditampung, diproses nanti |
| Cocok untuk | Data real-time yang butuh respons segera | Distribusi data ke banyak pihak, toleran delay |

---

## Apache Kafka

Kafka adalah Message Broker open-source yang sangat populer di skala enterprise.
SPLP menggunakan Kafka untuk pertukaran data asinkron antar instansi.

### Konsep utama Kafka:

**Topic**
Seperti "saluran" atau "channel" untuk kategori pesan tertentu.
```
topic: data-kependudukan
topic: data-pajak
topic: transaksi-api
```

**Producer**
Sistem yang **mengirim** pesan ke topic.
```
Dukcapil update data warga → kirim ke topic "data-kependudukan"
```

**Consumer**
Sistem yang **membaca** pesan dari topic.
```
Pemda Bandung subscribe ke topic "data-kependudukan" → terima update
Pemda Surabaya subscribe ke topic yang sama → juga terima update
```

**Broker**
Server Kafka itu sendiri — yang menyimpan dan mendistribusikan pesan.

**Partition**
Topic dipecah jadi beberapa partisi untuk **paralel processing** dan skalabilitas.
```
topic: data-kependudukan
  ├── partition 0 (data wilayah Jawa)
  ├── partition 1 (data wilayah Sumatera)
  └── partition 2 (data wilayah Indonesia Timur)
```

**Replication**
Setiap partisi disalin ke beberapa broker. Kalau satu broker mati, data tidak hilang.

---

## Di SPLP, Kafka dipakai untuk apa?

```
[Instansi Penyedia Data]
        |
        | Publish ke Kafka topic
        v
   [Kafka Cluster]
        |
        ├── Consumer: Instansi A
        ├── Consumer: Instansi B
        └── Consumer: Instansi C
```

Contoh use case:
- Dukcapil update data penduduk → semua instansi yang butuh dapat update
- API Gateway log transaksi → dikirim ke Kafka → diproses untuk monitoring
- Notifikasi perubahan kebijakan API → disebarkan ke semua tenant terkait

---

## Pekerjaan Kafka di scope.md

| Pekerjaan | Penjelasan |
|---|---|
| Setup klaster Kafka | Konfigurasi broker, partisi, replikasi |
| mTLS | Keamanan koneksi ke Kafka (lihat file 09) |
| ACL | Hak akses per topic per instansi |
| Naming Convention | Aturan penamaan topic yang konsisten |
| Dead Letter Queue | Penanganan pesan yang gagal (lihat file 15) |
| Monitoring | Throughput, consumer lag, error rate (lihat file 19) |

---

## Naming Convention Topic

Dari scope.md, akan ada standar penamaan topic Kafka.
Contoh format yang umum dipakai:
```
{environment}.{provider}.{data-domain}.{version}

prod.dukcapil.kependudukan.v1
prod.kemenkeu.pajak.v1
staging.pemda-bandung.perizinan.v1
```

Tanpa naming convention, di klaster yang besar bisa ada ratusan topic
yang sulit dikelola dan diaudit.

---

> **Lanjut ke:** [14 - WebSocket](14-websocket.md) — protokol komunikasi dua arah
> real-time yang juga diimplementasikan di SPLP.
