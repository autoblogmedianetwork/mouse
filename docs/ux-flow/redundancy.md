# Redundansi & arsitektur informasi — Heaviliate

Sumber bukti: kode + katalog (tanpa layar). Setiap butir menandai
`measured(kode)` atau `suspected`.

## Duplicate Paths (satu tujuan, banyak pintu)

1. **Membuat konten — 3 pintu, satu muara** `/antrian`:
   `/posting/baru` (4 tahap), `/batch` (menu: "Produksi Konten"), `/lab`
   (19 gerbang). Ditambah jalur video `/video` yang kini berisi tiga pembuat
   prompt (lihat journeys/045). → Rekomendasi: `/posting/baru` kanonik;
   `/batch` dipertahankan sebagai akselerator eksplisit; gerbang `/lab` yang
   berakhir di antrian dicabut dari alur (Lab = eksperimen, bukan produksi).
   `measured(kode)`
2. **Produk aktif — 3 pemilih yang tidak sinkron**: katalog→prefill,
   formulir inline di tahap produk, pemilih video (hanya baca katalog). Sudah
   menimbulkan keluhan nyata pemilik. → Satukan: draf = produk kerja,
   katalog = gudang; semua pemilih membaca keduanya. `measured(kode)`
3. **Menilai konten — mesin sama, dua pintu**: uji psikologi di `/posting/baru`
   vs "uji konten" di `/lab`. → Satu kanonik (di editor), pintu Lab jadi
   pintu masuk yang sama. `measured(katalog)` + `measured(kode: mesin di lib/)`
4. **Melihat jadwal — 4 permukaan**: `/antrian` (kartu), `/kalender`
   (tanggal), `/siap-copas` ("hari ini"), `/riwayat` ("Arsip Terbit" — lihat
   butir penamaan). Masing-masing punya sudut sah, tapi kartu antrian harus
   jadi permukaan verifikasi tunggal; cerita STORY-030 bahkan mewajibkan
   memverifikasi ke `/siap-copas`. → Jadwal terbaca di kartu; permukaan lain
   merujuk, bukan menduplikasi. `measured(kode)`
5. **Riwayat terbit — dua sumber kebenaran**: `/arsip` (localStorage) vs
   `/riwayat` (Supabase). Di nav hanya ada "Arsip Terbit" → `/riwayat`; rute
   `/arsip` sudah tidak ada — dokumentasi katalog masih menyebutnya. →
   Satukan atau jelaskan bedanya di UI. `measured(kode: rute)` +
   `measured(katalog)`
6. **Salin konten — 2 permukaan**: tombol salin di kartu `/antrian` vs
   `/siap-copas`. → `/siap-copas` kanonik ("layar pagi"); kartu antrian
   menautkannya. `measured(kode)`
7. **Kalkulasi uang — 3 alat**: kalkulator cuan `/analitik`, kalkulator iklan
   `/lab`, banding dua produk. Tujuan beda (proyeksi vs anggaran iklan vs
   pembanding) — overlap Parsial. → Pertahankan ketiganya, tapi beri satu
   kalimat di masing-masing: "kapan memakai ini vs yang lain". `suspected`
8. **Landing page — 2 pembuat HTML**: `/link` (halaman bio) vs Lab Iklan
   landing. → Bedakan namanya dan tugasnya di label; pertimbangkan satu
   mesin HTML dengan dua preset. `measured(katalog)`

## Duplicate Information (fakta sama, banyak permukaan)

1. Jumlah konten & status: Dashboard, `/antrian`, `/siap-copas`, `/kalender`
   → Dashboard = ringkasan kanonik; lainnya merujuk. `measured(katalog)`
2. Biaya AI: `/biaya`, panel anggaran di generate, pesan galat anggaran →
   pesan galat boleh mengulang (konteks kritis); panel dan halaman pilih satu.
   `measured(katalog)`
3. Status Threads: `/akun`, penanda `/antrian`, galat saat menjadwalkan →
   `/akun` kanonik; penanda di antrian berupa tautan ke sana. `suspected`
4. Persona/gaya: `/pengaturan`, panel preset, `lib/ai/gaya-bahasa` → satu
   konsep "gaya", tiga permukaan. Pilih satu nama untuk semuanya. `measured(kode)`

## Overlapping Features

1. **Bedah postingan vs uji psikologi** — dua penilai kualitas teks. →
   Gabung jadi satu panel dengan dua bagian, atau bedakan tajam: bedah =
   belajar dari konten lama; psikologi = menilai draf sekarang. `measured(katalog)`
2. **Empat alat perbaikan konten di `/lab`** (uji konten, versi jujur, dua
   sudut berdebat, varian paralel) — satu tujuan, empat pintu. → Satu alat
   dengan empat mode. `measured(katalog)`
3. **Ide dari masalah vs bank masalah** — data sama, dua pintu. → Satu
   permukaan; yang satu jadi tautan "pakai masalah ini". `measured(katalog)`
4. **Branding Kit vs Rencana 21 hari** — dua pemberi urutan konten pembuka.
   → Rencana 21 hari kanonik (lebih dekat tujuan komisi); Branding Kit jadi
   bahan di dalamnya. `suspected` (butuh verifikasi isi keduanya)
5. **Halaman `/video`: tiga pembuat prompt bertumpuk** — `PisahAlatVideo` +
   `NaskahYtCreate` + `AlurVideo` (1.604 baris) untuk satu tujuan; arah jalur
   hanya tertulis di komentar kode. → Satu panel kanonik + jalur lengkap
   terlipat; pensiunkan `AlurVideo` dari halaman. `measured(kode)`

## Hierarchy & IA

1. **Menu 14 item, tiga grup** (`nav-config.ts`): Dashboard, Fokus Hari Ini,
   Branding Akun, Riset, Katalog, Buat Posting, Buat Video, Siap Salin,
   Antrian Posting, Produksi Konten, Arsip Terbit, Kalender, Analitik,
   Eksperimen, Pengaturan. Pemula harus memilih di antara 15 opsi untuk satu
   pekerjaan harian ("tulis & kirim"). → Urutkan berdasar frekuensi: Buat
   Posting & Antrian di atas; Eksperimen, Kalender, Branding turun.
   `measured(kode)`
2. **Penamaan menu vs konsep berbeda-beda**: "Produksi Konten" = `/batch`;
   "Arsip Terbit" = `/riwayat`; "Buat Posting" = `/posting/baru`; tahap 1 di
   dalamnya bernama "Penawaran" padahal isinya produk; "Buat Video" menampung
   tiga komponen tanpa nama. → Satu konsep satu nama, mulai dari menu. —
   `measured(kode)`
3. **Nomor cerita UX tidak konsisten** (katalog induk 006/015/016/022/030/034/
   045/051 vs berkas topik 001/005/001/001/003/001/001/001) — membuat
   diskusi lintas dokumen rawan salah acuan. → Tambahkan kolom "ID induk" di
   setiap berkas topik, atau samakan nomornya. `measured(kode)`
4. **Grup "alur" memuat 7 item** — lebih banyak daripada grup lain; "alur"
   seharusnya pendek. `measured(kode)`

## Ringkasan angka

| Jenis | Butir |
|---|---|
| Duplicate paths | 8 (3 perlu disatukan, 5 perlu dideklarasikan kanonik) |
| Duplicate information | 4 |
| Overlapping features | 5 (2 gabung, 3 bedakan) |
| Hierarchy & IA | 4 |
