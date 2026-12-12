# Video affiliate dari HP dengan YouTube Create

Alur ini menggantikan jalur Colab/CapCut untuk video pendek: satu HP, satu
aplikasi gratis, tanpa upload ke komputer dan tanpa langganan. Naskahnya dibuat
oleh prompt `naskah-video-ytcreate.v1`.

## Kenapa jalur ini

| Hal | YouTube Create | Jalur Colab/CapCut |
|---|---|---|
| Biaya | Gratis, tanpa iklan | Gratis, tapi butuh komputer |
| Rekaman | Langsung dari HP | Pindah berkas dulu |
| Teks otomatis | Auto-Captions satu ketuk (maks 60 detik) | Manual |
| Suara bising | Audio cleanup bawaan | Manual |
| Latar | Cut out / chroma key bawaan | Perlu greenscreen |
| Ekspor | Sampai 4K, 9:16 langsung | Perlu setelan sendiri |

Syarat minimum: Android dengan RAM 4 GB (atau iPhone XR ke atas, iOS 17+).

## Ukuran video yang realistis

| Setelan | Nilai | Alasan |
|---|---|---|
| Rasio | **9:16** | Shorts, Reels, TikTok — satu berkas untuk semua |
| Resolusi | **1080 × 1920** | 4K tidak menambah mutu di layar HP, hanya memperlambat unggah |
| Frame rate | **30 fps** | 60 fps tidak terlihat bedanya untuk talking head |
| Durasi | **30–45 detik** | Batas keras 60 detik (Auto-Captions gagal di atas itu) |
| Ukuran berkas | ± 40–80 MB | Cukup, masih cepat diunggah dari kuota HP |

### Area aman teks

UI Shorts menutupi gambar. Taruh semua teks di dalam kotak ini:

```
1080 × 1920
┌─────────────────────────┐  ← 0
│   kosong 150 px         │
├─────────────────────────┤  ← 150
│                         │
│   AREA AMAN TEKS        │
│   (1080 × 1390)         │
│                         │
├─────────────────────────┤  ← 1540
│   kosong 380 px         │
└─────────────────────────┘  ← 1920
```

Di bawah 380 px ada judul, tombol like/komentar, dan nama channel. Di atas
150 px ada bilah pencarian. Teks di zona itu akan tertutup.

## Bisa diposting ke mana saja

Satu berkas **1080 × 1920, 30 fps, 25–55 detik** bisa dipakai ulang di semua
platform vertikal. Tidak perlu diekspor ulang.

| Platform | Bisa | Yang perlu diperhatikan |
|---|---|---|
| YouTube Shorts | Ya | Jalur utama; unggah langsung dari YouTube Create |
| Instagram Reels | Ya | Tombol like/komentar menutupi **sisi kanan**; jangan taruh teks di 120 px kanan |
| Facebook Reels | Ya | Afiliasi lewat **Halaman**, bukan profil pribadi (pasal 2.7 T&C Shopee) |
| TikTok | Ya | Tombol di kanan + deskripsi bawah; teks aman di tengah |
| Shopee Video | Ya | Diunggah dari aplikasi Shopee; komisi lewat program Shopee Video, bukan tautan bio |
| WhatsApp Status | Ya | Aman, tapi jangan blast ke banyak grup (pasal 6.3o) |

### Jebakan utama: musik

Pustaka musik YouTube Create dijanjikan bebas royalti **untuk YouTube**. Untuk
platform lain janji itu tidak berlaku, dan musik adalah penyebab paling umum
video dibisukan atau diturunkan.

Aturannya:

- Musik dari pustaka **YouTube Create** → hanya untuk YouTube.
- Untuk Instagram, Facebook, TikTok, Shopee Video → pakai **pustaka audio
  platform itu sendiri**, atau trek dengan lisensi yang jelas untuk komersial.
- Paling aman: **suara asli + voiceover + efek suara** tanpa musik. Video
  affiliate jarang butuh musik; yang menjual adalah ucapan dan wajah.

### Area aman yang berlaku untuk semua

Angka 150 px atas dan 380 px bawah dari panduan ini sudah mengambil yang paling
ketat. Tambahan satu aturan: **jangan menaruh teks di 120 px sisi kanan**,
karena di Reels dan TikTok ada tombol like/komentar/ bagi.

### Tanda materi promosi

`#publi` wajib di deskripsi setiap platform, bukan hanya di YouTube. Satu video
diunggah ke lima tempat berarti lima kali menuliskan tanda itu.

## Rekam: wajah kamu adalah bahannya

Saya tidak bisa membuat wajahmu, dan tidak boleh — wajah palsu buatan AI untuk
mengaku-ngaku sudah memakai produk adalah penipuan dan bisa membuat akun
bermasalah. Jadi wajahnya **kamu rekam sendiri**, dan itu justru lebih kuat
karena orang membeli dari orang.

Adegan 1 dan adegan terakhir wajib kamera depan:

- **Jarak** 40–50 cm dari wajah (sepanjang lengan bawah)
- **Tinggi** HP setinggi mata, sedikit di atas dagu, jangan menunduk
- **Cahaya** dari jendela di **depan** wajah, jangan dari belakang
- **Frame** kepala sampai dada, sisakan ruang di sisi kiri untuk teks
- **Latar** dinding polos; kalau berantakan, pakai *cut out* di YouTube Create
- **Suara** rekam di ruangan berkarpet atau selimut, bukan di kamar mandi
- **Durasi per potongan** 3–6 detik; jangan merekam 40 detik sekali jalan

Adegan tengah boleh tanpa wajah: tangan memegang produk, produk dipakai,
timbangan/harga, tekstur, sebelum-sesudah.

## Langkah kerja

1. **Naskah.** Jalankan prompt `naskah-video-ytcreate.v1` dengan nama produk,
   harga, masalah pembeli, dan kelebihan nyata. Hasilnya rencana adegan lengkap
   berikut ucapan, teks layar, b-roll, dan setelan ekspor.
2. **Rekam mengikuti daftar adegan.** Buka daftar `adegan`, rekam satu per satu
   sesuai kolom `rekam`. Jangan improvisasi urutan; nanti susah dipotong.
3. **Impor ke YouTube Create.** Buat proyek baru, pilih **9:16**, masukkan semua
   potongan sesuai urutan.
4. **Rapikan gambar.** Potong bagian mati di awal/akhir tiap klip. Inilah yang
   paling menentukan video terasa cepat atau lambat.
5. **Auto-Captions.** Ketuk **Captions → All videos → Bahasa Indonesia →
   Generate**. Perbaiki nama produk yang salah didengar.
6. **Teks layar.** Ambil tiga baris dari `captions.baris_penting`. Letakkan di
   area aman, ukuran besar, satu baris per potongan.
7. **Audio.** Rekam **voiceover** langsung di aplikasi kalau suara asli banyak
   bising, lalu **audio cleanup**. Tambahkan musik dari pustaka, lalu
   **Find Beats** dan potong sesuai petunjuk `audio.beat`.
8. **Ekspor.** 1080 × 1920, 30 fps. Simpan ke galeri.
9. **Unggah dan tautkan.** Unggah sebagai Shorts, taruh `#publi` di deskripsi,
   lalu arahkan penonton ke tautan bio. Tempel kode pelacak di **Sub ID 1** saat
   membuat tautan Shopee supaya komisinya bisa dilacak.

## Kepatuhan yang tidak boleh dilanggar

- **Tanda materi promosi**: `#publi` di judul atau deskripsi. Bukan pilihan.
- **Jangan sebut nama marketplace** di ucapan maupun teks layar.
- **Jangan pakai klaim karangan**: harga, diskon, "sisa 3", "kata dokter",
  "terbukti menyembuhkan". Prompt sudah dilarang menulisnya; kamera juga.
- **Jangan potong tautan** dengan pemendek seperti bit.ly — pasal 2.6 dan 6.3(o)
  melarang membungkus tautan affiliate.
- **Satu akun, satu identitas**. Jangan pakai rekaman orang lain sebagai wajahmu.

## Kesalahan yang paling sering

1. Mulai dengan "Hai semuanya, jumpa lagi" — 3 detik pertama hilang, penonton
   sudah lewat. Mulai dari masalah atau hasil.
2. Teks layar di zona yang tertutup UI Shorts.
3. Musik lebih keras daripada suara. Kalau penonton harus menebak ucapan, mereka
   pergi.
4. Video 70 detik. Auto-Captions tidak jalan, dan Shorts tidak menambah jangkauan
   untuk video sepanjang itu.
5. Klaim "diskon 50%" yang tidak bisa dibuktikan. Komisi hangus, akun berisiko.

## Cara memperbaiki setelah terbit

Catat hasilnya di **Arsip Terbit** dan impor laporan performa mingguan. Setelah
ada dua-tiga video, lihat **Rangking sudut konten** di Analitik: sudut yang
komisinya cair dilanjutkan, sudut yang banyak klik tapi nol komisi diganti
sudutnya, bukan diperbanyak videonya.
