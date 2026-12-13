# ADR 0034 — Satu kit konten, banyak varian platform

- **Status:** Usulan (belum diimplementasikan)
- **Tanggal:** 2026-02-14
- **Konteks:** Pemilik akun menyebar satu produk ke semua platform yang ia punya
  (Threads, X, WhatsApp Status, TikTok, Instagram, Facebook) untuk menjangkau
  audiens dari kalangan berbeda. Alur sekarang menganggap konten itu satu, jadi
  menyebar ke enam platform berarti menulis enam kali dari nol, dan penilai
  kepatuhan sering hanya dipakai di satu tempat.

## Masalah yang sebenarnya

Bukan jumlah menu. Yang membuat pemula berhenti di platform kedua adalah
**kerja yang berulang**: bahan sama (produk, sudut, masalah pembeli), tapi
ditulis ulang enam kali dengan batas karakter dan bentuk berbeda. Ditambah dua
kebocoran: penilai tidak dipakai konsisten, dan jejak "sudah tayang di mana"
hilang setelah beberapa hari.

## Keputusan

**Bahan sekali, varian per platform.** Tiga lapis:

| Lapis | Isi | Dibuat berapa kali |
|---|---|---|
| **Kit** | produk + sudut + masalah pembeli + bukti | sekali per produk |
| **Varian** | teks untuk satu platform, dengan bentuk dan batasnya sendiri | sekali per platform |
| **Terbit** | catatan sudah tayang, waktu, platform | sekali per varian |

Halaman **Buat konten** menjadi papan berisi enam slot:

```
Kit: Rak dapur susun tiga — sudut "meja berantakan"
┌────────────┬────────────┬────────────┬────────────┬────────────┬────────────┐
│ Threads    │ X          │ WA Status  │ TikTok     │ Instagram  │ Facebook   │
│ siap       │ perlu 2    │ draf       │ video      │ kosong     │ kosong     │
│ 480/500    │ 300/280    │ 690/700    │ naskah ✓   │            │            │
└────────────┴────────────┴────────────┴────────────┴────────────┴────────────┘
        [ Buat semua yang kosong ]      [ Selesai → Antrian ]
```

Slot kosong bukan pintu mati: satu tombol **"Buat semua yang kosong"** mengisi
semua varian dari bahan yang sama, masing-masing sudah dipotong ke batas
platformnya.

### Bentuk per platform

| Platform | Bentuk | Batas | Sumber angka |
|---|---|---|---|
| Threads | satu posting / utas | 500 | `lib/platforms/batas.ts` |
| X | satu posting / thread | 280 | idem |
| WhatsApp Status | teks + gambar | 700 | idem |
| TikTok | video + caption | 2200 | idem |
| Instagram | **belum diputuskan** | — | perlu dicek dulu |
| Facebook | **belum diputuskan** | — | perlu dicek dulu |

Angka Instagram dan Facebook sengaja dikosongkan. Saya tidak menaruh angka yang
belum punya sumber; kalau salah, pengguna akan menulis terlalu panjang dan
hasilnya terpotong di aplikasi aslinya.

### Penyesuaian otomatis

Dari satu teks kit, fungsi murni memotong per batas:

- **X / Threads satu posting**: potong di batas kalimat, bukan di tengah kata;
  kalau tidak muat, tawarkan jadi thread/utas dengan penomoran.
- **WhatsApp Status**: ambil dua kalimat pertama + ajakan, sisanya dibuang.
- **TikTok**: caption pendek + hashtag; naskah video memakai jalur prompt yang
  sudah ada (ChatGPT → Flow → YouTube Create).

Semua pemotongan **deterministik** (fungsi murni, bisa diuji, tanpa AI). AI
hanya dipakai kalau pengguna menekan "tulis ulang lebih pas", bukan di jalur
wajib.

### Penilaian per varian, ringkasan sekali

Uji psikologi dan periksa kepatuhan berjalan pada **tiap varian**, karena
batasnya beda. Hasilnya diringkas di kepala papan: "6 varian, 4 bersih, 2 perlu
diperbaiki" — satu klik membuka yang bermasalah. Ini menutup kebocoran
"dinilai di satu tempat saja".

### Selesai per varian

Tombol "Selesai" menandai satu varian masuk antrian dengan label platformnya.
Antrian bisa disaring per platform — sesuatu yang sekarang tidak mungkin karena
platform hanya teks bebas. Menyebar satu produk menghasilkan enam baris antrian
yang bisa dilacak terpisah.

## Perubahan alur yang ikut

1. **Empat tahap jadi dua**: "Bahan" dan "Tulis". Analisis sudut tidak jadi
   halaman sendiri; ia muncul sebagai tiga saran di samping editor.
2. **Lab turun pangkat**: 19 bagian di `/lab` tetap ada, tapi alat yang sering
   dipakai (uji psikologi, periksa kepatuhan) dipromosikan jadi tombol di editor.
3. **Pemilih produk membaca dua rak**: draf terakhir (`autothreads-draft-posting`)
   dan Katalog (`autothreads-products`). Ini memperbaiki keluhan "katalog kosong
   padahal sudah diisi di Buat posting" — produk yang belum pernah ditekan
   "Simpan produk" hanya hidup di draf.

## Yang tidak dilakukan

- Tidak ada auto-posting ke platform selain Threads. Threads tetap satu-satunya
  jalur resmi (ADR 0023); platform lain tetap salin-tempel manual.
- Tidak ada pelacakan klik lintas platform. Atribusi tetap lewat kode pelacak
  per link, sesuai panduan di `lib/performa/panduan-pelacakan.ts`.
- Tidak membongkar tabel Supabase. Kit dan varian disimpan di localStorage
  dulu; sinkron menyusul kalau terbukti dipakai.

## Alternatif yang ditolak

| Alternatif | Alasan ditolak |
|---|---|
| Enam halaman platform terpisah | Bahan dan hasil tidak terhubung; menulis enam kali |
| Satu editor dengan dropdown platform | Tidak terlihat progres; slot yang belum diisi tidak pernah terlihat |
| Auto-generate enam varian sekaligus dengan AI | Biaya kredit × 6 tiap produk, dan hasilnya sering perlu ditulis ulang total |

## Risiko

1. **Papan enam kolom di HP** bisa sempit. Rencana: kartu bertumpuk vertikal
   dengan status di kanan, bukan grid enam kolom.
2. **Terlalu banyak varian setengah jadi**. Rencana: slot kosong ditandai
   "kosong", bukan "draf", dan tidak masuk antrian sampai disentuh.
3. **Angka batas platform berubah**. Rencana: semua angka di
   `lib/platforms/batas.ts` dengan komentar sumber, plus tes yang gagal kalau
   ada platform tanpa batas.

## Pertanyaan terbuka

1. Bentuk konten yang dipakai di **Instagram** (reels / carousel / story) dan
   **Facebook** (teks panjang / gambar / video)?
2. Apakah papan kit ini menggantikan halaman `/posting/baru` sepenuhnya, atau
   `/posting/baru` tetap ada sebagai jalur cepat satu platform?
