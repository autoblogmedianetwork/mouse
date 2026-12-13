# UX Flow Plan — Heaviliate

- **Tanggal:** 2026-02-14
- **Sumber bukti:** **kode + katalog** (bukan live pass). Alasan: semua halaman
  dalam dipagari ke `/masuk`, pintu otomatis (magic link) butuh baca email yang
  tidak bisa dijalankan agen, dan tidak ada akun uji yang diberikan. Artefak
  `ux-walker` lama tidak dipakai: `run-history.json` tidak ada dan ada commit UI
  besar setelahnya (`506a639`, `9cfb706`, `cc049b0`).
- **Konsekuensi kejujuran:** setiap temuan ditandai `measured(kode)` bila
  langkah/label dihitung dari kode, atau `suspected` bila butuh klik nyata.
  Tidak ada tangkapan layar; temuan yang membutuhkan tampilan ditunda untuk
  live pass. Kata sandi diberikan belakangan → temuan bisa dinaikkan statusnya.

## Alur terpilih (8)

| ID | Alur | Kenapa dipilih |
|----|------|----------------|
| 006 | Pertama kali masuk, semua kosong | pintu masuk semua orang; menentukan kesan "pusing" |
| 016 | Menambah produk pertama dengan tangan | awal makan dari seluruh alur; tanpa produk tidak ada apa-apa |
| 015 | Memilih produk dari katalog untuk diposting | keluhan nyata pemilik: pemilih kosong padahal sudah isi |
| 022 | Membuat satu posting dari nol lewat empat tahap | jalur uang; ideal 4 tapi nyatanya lebih |
| 045 | Menyusun naskah video YouTube Create | jalur video, sedang dikerjakan; pemilik ingin video menyatu |
| 030 | Menjadwalkan kirim ke Threads | ujung jalur: kalau berat di sini, semua di depannya terasa sia-sia |
| 034 | Menyalin utas siap tempel ke Threads | jalur manual tempel — pengguna akhir tiap hari |
| 051 | Menambah provider AI dan mengujinya | penghalang pemula sebelum konten pertama bisa dibuat |

Cakupan: orientasi ✓, katalog ✓, buat-posting ✓, video ✓, antrian ✓,
terbit ✓, pengaturan ✓. Riset, analitik, branding tidak dijadwalkan — kena di
tahap redundansi lewat daftar kandidat, dan dicatat sebagai celah cakupan.

## Kandidat redundansi (disalin dari katalog)

### Duplicate paths
- Membuat konten: `/posting/baru` (4 tahap) vs `/batch` vs `/lab` (19 gerbang) — semua berakhir di `/antrian`.
- Menambah produk: formulir manual `/katalog` vs `/impor` (CSV) vs "kirim ke katalog" dari `/riset`.
- Mencari produk: cari di `/katalog`, pemilih di `/posting/baru`, `/batch`, `/cari` global.
- Menilai konten: uji psikologi `/posting/baru` vs uji konten `/lab` — mesin sama, dua pintu.
- Melihat jadwal: `/antrian` vs `/kalender` vs `/siap-copas` vs `/arsip`.
- Kalkulasi uang: kalkulator cuan `/analitik` vs kalkulator iklan `/lab` vs `lib/kalkulator/banding`.
- Landing: `/link` halaman bio vs Lab Iklan landing page — dua pembuat HTML.
- Riwayat terbit: `/arsip` (localStorage) vs `/riwayat` (Supabase).

### Duplicate information
- Jumlah konten & status: Dashboard, `/antrian`, `/siap-copas`, `/kalender`.
- Biaya AI: `/biaya`, panel anggaran di generate, pesan galat anggaran.
- Waktu jadwal: kartu antrian, `/kalender`, `/siap-copas`, `/arsip`.
- Status Threads: `/akun`, penanda `/antrian`, galat saat menjadwalkan.
- Tautan afiliasi: `/katalog`, `/pengaturan`, kartu konten.
- Persona/gaya: `/pengaturan`, panel preset, `lib/ai/gaya-bahasa`.

### Overlapping features
- Bedah postingan vs uji psikologi — sama-sama menilai teks.
- Empat alat `/lab` (uji konten, versi jujur, dua sudut, varian paralel) — satu tujuan.
- Ide dari masalah (`/lab`) vs bank masalah (`/riset`) — satu data, dua pintu.
- Branding Kit vs Rencana 21 hari — dua pemberi urutan konten pembuka.

## Prioritas pertanyaan pemilik

Dua pertanyaan yang melatari kritik ini (dari diskusi sebelum kritik):
1. Alur terlalu panjang dan berulang — pemilik ingin "isi data → buat → pilih platform → tempel".
2. Video harus menyatu di alur, bukan halaman terpisah.
