# UX Path Catalog: Heaviliate

Generated: 2026-02-14
Total Stories: 64
Coverage: 58 / 63 fitur (92%)

Langkah lengkap, variasi, dan kasus pinggir setiap cerita ada di
`docs/ux-paths/topics/{topik}.md`. Berkas ini adalah indeks + peta untuk ux-walker.

## Summary

| Type | Count |
|------|-------|
| Short | 37 |
| Medium | 26 |
| Long | 1 |

## Coverage Matrix

| Feature Area | Stories | Gaps |
|--------------|---------|------|
| Masuk dan sesi | 001-005 | Tidak ada jalur lupa kata sandi di UI |
| Orientasi dan alur harian | 006-010 | Ringkasan Dashboard vs Antrian belum pernah diuji kesamaannya |
| Riset dan peluang | 011-015 | Skor peluang tidak memeriksa kepatuhan iklan |
| Katalog produk | 016-021 | Tidak ada hapus massal |
| Membuat posting | 022-027 | Ekspor carousel sebagai gambar tidak ada |
| Antrian dan pengiriman | 028-033 | Tidak ada percobaan ulang otomatis setelah gagal |
| Terbit dan arsip | 034-038 | Tidak ada penanda "sudah ditempel" per konten |
| Analitik dan atribusi | 039-044 | Tidak ada hapus baris performa per periode |
| Video dan iklan | 045-050 | Tidak ada pelacakan status komisi per video |
| Pengaturan dan data | 051-056 | **Tidak ada jalur impor cadangan** (risiko kehilangan data) |
| Branding dan rencana | 057-060 | Branding Kit tidak melewati pemeriksa kepatuhan |
| Offline dan pemulihan | 061-064 | Tidak ada penanda versi cache ke pengguna |

## Story Dependency Graph

```text
STORY-001..005 (Masuk)
└── STORY-006 (Dashboard kosong / tur awal)
    ├── STORY-011 (Riset audiens) ── STORY-013 (Skor peluang) ── STORY-015 (Pilih produk)
    ├── STORY-016 (Tambah produk) ── STORY-017 (Cari/filter) ── STORY-019 (Sembunyikan/hapus)
    ├── STORY-022 (Posting 4 tahap)
    │   ├── STORY-023 (Uji psikologi)
    │   ├── STORY-024 (Periksa kepatuhan)
    │   ├── STORY-025 (Utas panjang)
    │   └── STORY-026 (Carousel)
    ├── STORY-028 (Antrian) ── STORY-029 (Checklist gate) ── STORY-030 (Jadwalkan)
    │   └── STORY-031 (Hubungkan Threads) ── STORY-032 (Kirim saat buka aplikasi)
    ├── STORY-034 (Siap salin) ── STORY-035 (Template CTA) ── STORY-036 (sub_id) ── STORY-037 (Arsip)
    ├── STORY-039 (Impor performa) ── STORY-041 (Peta sub_id) ── STORY-042 (Rangking sudut)
    ├── STORY-045 (Naskah video) ── STORY-047 (Kalkulator iklan) ── STORY-048 (Draf iklan) ── STORY-049 (Landing)
    ├── STORY-051 (Provider AI) ── STORY-054 (Biaya AI) ── STORY-063 (Batas anggaran)
    ├── STORY-055 (Cadangkan) ── STORY-064 (Data hilang)
    └── STORY-057 (Branding Kit) ── STORY-058 (Halaman bio) ── STORY-059 (Rencana 21 hari)
```

## All Stories

### Masuk dan sesi — `topics/masuk-sesi.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 001 | Tamu membuka tautan Antrian dari catatan lama | short | 5 |
| 002 | Masuk dengan tautan sekali pakai dari HP | medium | 4 |
| 003 | Masuk dengan kata sandi karena email telat | short | 3 |
| 004 | Keluar lalu masuk lagi di perangkat yang sama | short | 2 |
| 005 | Sesi habis di tengah mengerjakan draft | medium | 3 |

### Orientasi dan alur harian — `topics/orientasi-dashboard.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 006 | Pertama kali masuk, semua kosong | medium | 3 |
| 007 | Membaca ringkasan setelah punya beberapa konten | short | 1 |
| 008 | Fokus Hari Ini memberi satu langkah | short | 2 |
| 009 | Memakai Rencana Perdana 21 hari | medium | 3 |
| 010 | Melihat kalender jadwal sebulan | short | 2 |

### Riset dan peluang — `topics/riset-peluang.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 011 | Riset audiens dengan persona siap pakai | medium | 3 |
| 012 | Menemukan masalah audiens lalu menyimpannya | short | 3 |
| 013 | Melihat skor peluang produk | medium | 3 |
| 014 | Mengimpor banyak produk sekaligus ke Katalog | medium | 4 |
| 015 | Memilih produk dari katalog untuk diposting | short | 3 |

### Katalog produk — `topics/katalog-produk.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 016 | Menambah produk pertama dengan tangan | short | 3 |
| 017 | Mencari dan memfilter dengan tag | short | 2 |
| 018 | Menandai favorit lalu mengirim ke produksi | medium | 3 |
| 019 | Menyembunyikan dan menghapus produk | short | 3 |
| 020 | Menduplikasi produk untuk varian baru | short | 3 |
| 021 | Menambah produk tanpa tautan afiliasi dulu | short | 3 |

### Membuat posting — `topics/buat-posting.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 022 | Membuat satu posting dari nol lewat empat tahap | medium | 4 |
| 023 | Menguji konten dengan uji psikologi sebelum posting | short | 2 |
| 024 | Memeriksa kepatuhan dengan konteks iklan | medium | 3 |
| 025 | Menulis utas panjang sebagai lampiran | medium | 3 |
| 026 | Menyusun carousel dengan beberapa slide | medium | 4 |
| 027 | Memakai preset gaya dan persona bernama | short | 2 |

### Antrian dan pengiriman — `topics/antrian-kirim.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 028 | Meninjau konten draft di antrian | short | 2 |
| 029 | Melewati checklist gate sebelum menandai siap | medium | 2 |
| 030 | Menjadwalkan kirim ke Threads | medium | 3 |
| 031 | Menghubungkan akun Threads lewat OAuth | medium | 4 |
| 032 | Kirim otomatis saat aplikasi dibuka | short | 0 |
| 033 | Membatalkan semua jadwal dan memutus akun | short | 3 |

### Terbit dan arsip — `topics/terbit-arsip.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 034 | Menyalin utas siap tempel ke Threads | short | 2 |
| 035 | Menyisipkan template CTA pribadi | short | 2 |
| 036 | Menempelkan kode pelacak sub_id | short | 3 |
| 037 | Melihat arsip terbit dan status akhir | short | 2 |
| 038 | Mencari satu konten lama di seluruh data | short | 2 |

### Analitik dan atribusi — `topics/analitik-atribusi.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 039 | Mengimpor laporan performa dari Shopee | medium | 4 |
| 040 | Membaca ringkasan komisi dan tren | short | 1 |
| 041 | Memetakan sub_id ke konten | medium | 3 |
| 042 | Melihat rangking sudut konten | medium | 2 |
| 043 | Menghitung potensi cuan satu produk | short | 3 |
| 044 | Membandingkan dua produk berdampingan | short | 2 |

### Video dan iklan — `topics/video-iklan.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 045 | Menyusun naskah video YouTube Create | medium | 4 |
| 046 | Membaca spesifikasi teknis video | short | 1 |
| 047 | Mengatur anggaran iklan dengan kalkulator | medium | 3 |
| 048 | Membuat draf iklan Meta dari produk | medium | 4 |
| 049 | Membuat landing page lalu mengunduhnya | medium | 4 |
| 050 | Mencari bagian tertentu di Lab yang panjang | short | 2 |

### Pengaturan dan data — `topics/pengaturan-data.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 051 | Menambah provider AI dan mengujinya | medium | 4 |
| 052 | Mengubah persona dan preset gaya | short | 3 |
| 053 | Mengatur link afiliasi dan template deskripsi | short | 3 |
| 054 | Melihat biaya AI bulan ini | short | 2 |
| 055 | Mencadangkan semua data | short | 2 |
| 056 | Menghapus data per kategori | medium | 4 |

### Branding dan rencana 21 hari — `topics/branding-rencana.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 057 | Menyusun Branding Kit 7 hari untuk akun baru | medium | 3 |
| 058 | Membuat halaman bio lalu mengunduhnya | short | 3 |
| 059 | Mengikuti rencana 21 hari menuju komisi pertama | long | 5 |
| 060 | Menyimpan dan memakai ulang pelajaran dari konten lampau | short | 3 |

### Offline dan pemulihan — `topics/offline-pemulihan.md`
| ID | Title | Type | Ideal |
|----|-------|------|-------|
| 061 | Membuka aplikasi tanpa sinyal | short | 1 |
| 062 | Pengiriman terjadwal gagal dan harus dicoba lagi | medium | 3 |
| 063 | Biaya AI mencapai batas bulanan | short | 1 |
| 064 | Data lokal hilang setelah membersihkan peramban | short | 3 |

## Redundancy Candidates

### Duplicate paths (same goal, multiple routes)
- **Membuat konten**: `/posting/baru` (alur 4 tahap) vs `/batch` (banyak produk) vs
  `/lab` (19 gerbang eksperimen). Semua berakhir di `/antrian` — hasilnya sama.
- **Menambah produk**: formulir manual di `/katalog` vs `/impor` (CSV) vs
  "kirim ke katalog" dari skor peluang di `/riset`.
- **Mencari produk**: kolom cari di `/katalog`, `/posting/baru` (pemilih produk),
  `/batch`, dan halaman global `/cari`.
- **Menilai kelayakan konten**: "uji psikologi" di `/posting/baru` vs "uji konten" di
  `/lab` (mesin sama, dua pintu masuk), dan "periksa kepatuhan" yang menilai hal lain lagi.
- **Melihat jadwal**: `/antrian` (status per kartu), `/kalender` (per tanggal),
  `/siap-copas` ("Terjadwal hari ini"), `/arsip` (yang sudah lewat).
- **Kalkulasi uang**: `/analitik` kalkulator cuan vs `/lab` kalkulator iklan vs
  `lib/kalkulator/banding` untuk dua produk.
- **Landing/halaman tujuan**: `/link` halaman bio vs Lab Iklan landing page — dua
  pembuat HTML terpisah.
- **Melihat riwayat terbit**: `/arsip` (localStorage) vs `/riwayat` (Supabase).

### Duplicate information (same fact, multiple surfaces)
- Jumlah konten dan status: Dashboard, `/antrian`, `/siap-copas`, `/kalender`.
- Biaya AI: `/biaya`, panel anggaran di dalam alur generate, dan pesan galat anggaran.
- Waktu jadwal kirim: kartu antrian, `/kalender`, `/siap-copas`, `/arsip`.
- Status akun Threads: `/akun`, penanda di `/antrian`, dan galat saat menjadwalkan.
- Tautan afiliasi produk: `/katalog`, `/pengaturan` (link program), kartu konten.
- Persona/gaya: `/pengaturan`, panel preset gaya di alur posting, `lib/ai/gaya-bahasa`.

### Overlapping features/tools
- "Bedah postingan" (`/lab`) dan "uji psikologi" sama-sama menilai kualitas teks.
- "Uji konten", "versi jujur", "dua sudut berdebat", "varian paralel" di `/lab` —
  empat alat berbeda untuk tujuan yang mirip (memperbaiki satu konten).
- "Ide dari masalah" (`/lab`) dan "Riset → bank masalah" berbagi data yang sama.
- Branding Kit dan Rencana 21 hari sama-sama memberi urutan konten pembuka.

## Gaps & Recommendations

1. **Tidak ada jalur impor cadangan.** Ekspor ada (`/pengaturan`), pemulihan tidak.
   Semua data inti ada di localStorage; satu "bersihkan data peramban" menghapus
   seluruh riwayat kerja. Ini risiko tertinggi di seluruh aplikasi.
2. **Dua sumber kebenaran** (localStorage vs Supabase) untuk konten dan riwayat.
   Pengguna bisa melihat isi berbeda di `/arsip` dan `/riwayat` tanpa penjelasan.
3. **Delapan pintu masuk untuk membuat konten** — bagus untuk kelengkapan, buruk untuk
   orientasi. Kandidat utama untuk dirunutkan oleh `ux-flow`.
4. **Tidak ada konfirmasi jumlah** pada beberapa aksi berisiko (batalkan semua,
   hapus kategori) — sebagian sudah, sebagian belum.
5. **Batas 19 bagian di `/lab`** membuat daftar isi hampir satu layar penuh di HP;
   perlu diuji apakah pengelompokan masih terbaca.
6. **Kepatuhan tidak menyentuh jalur video dan branding** — konten video dan 7 hari
   pembuka bisa lolos tanpa pemeriksaan `#publi`.

## Suggested first walk

Cerita yang paling cepat mengungkap masalah nyata, dalam urutan ini:
001, 006, 016, 022, 029, 030, 034, 039, 051, 055.
