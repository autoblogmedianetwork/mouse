# App Discovery: Heaviliate

## Application Type

Aplikasi web (Next.js 16 App Router) yang dipasang sebagai PWA. Dipakai satu orang
dari browser laptop dan HP. Bukan produk multi-pengguna — lihat `PRODUCT.md`.

## Tech Stack

- Next.js 16 (server + client components), Tailwind v4 dengan token di `app/globals.css`
- Supabase: auth (magic link + kata sandi) dan tabel per pengguna dengan RLS
- localStorage sebagai sumber data utama sebelum sinkron (`autothreads-*`)
- Provider AI di server (kunci disimpan terenkripsi, ada batas biaya bulanan)
- Service worker untuk mode offline (`public/sw.js`, `public/offline.html`)

## User Roles

- **Pemilik akun (satu-satunya peran)**: afiliator pemula Shopee Affiliate yang
  menulis konten Threads. Bisa melakukan semua hal; tidak ada admin, tidak ada tamu
  yang melihat data.
- **Tamu** (belum masuk): hanya bisa melihat `/masuk`; semua rute lain mengalihkan
  ke sana.

## Feature Map

### Masuk dan sesi
- Masuk tautan sekali pakai (magic link) lewat email
- Masuk dengan kata sandi (tanpa email) sebagai jalur cadangan
- Status sesi dan keluar

### Orientasi dan alur harian
- Dashboard: bilah alur 4 langkah, ringkasan, pengingat cadangan, tur awal
- Fokus Hari Ini: satu langkah yang harus dikerjakan hari ini
- Rencana Perdana 21 hari
- Kalender jadwal posting

### Riset
- Input riset audiens (persona siap pakai, tempel cepat)
- Review pasar dan peluang produk dengan skor
- Bank masalah (tersimpan, dipakai ulang)

### Katalog produk
- Tambah produk manual dan impor
- Cari, filter tag, favorit, duplikat, sembunyikan, hapus
- Kirim produk terpilih ke Produksi Konten

### Membuat konten
- Alur 4 tahap: produk → analisis/ide → generate → preview
- Utas panjang (lampiran teks Threads)
- Carousel (slide editor + pratinjau)
- Uji psikologi konten dan periksa kepatuhan di tahap preview
- Preset gaya, persona bernama, pengaturan generate
- Status editor dengan batas karakter

### Antrian dan pengiriman
- Antrian review per status, checklist gate sebelum siap posting
- Jadwalkan kirim (titip kirim) ke Threads
- Kirim otomatis saat aplikasi dibuka, tombol "Proses sekarang"
- Batalkan semua jadwal, putuskan akun Threads

### Terbit dan arsip
- Siap Salin: utas siap tempel, template CTA pribadi, kode pelacak sub_id
- Arsip Terbit: catatan waktu, mode, status akhir
- Riwayat dari Supabase

### Analitik dan atribusi
- Impor laporan performa (CSV) dengan pemetaan kolom
- Ringkasan komisi, GMV, produk terlaris, tren bulanan
- Insight atribusi per gaya pembuka dan posisi link
- Peta sub_id → konten, rangking sudut konten
- Kalkulator Cuan dan kalkulator banding produk

### Video
- Naskah YouTube Create dengan referensi wajah dan produk
- Storyboard Google Flow
- Bahan slideshow (Colab)

### Lab eksperimen (19 bagian)
- Bedah postingan, utas panjang, uji konten, ide dari masalah
- Serial 7/30 hari, hashtag, rapi curhatan, dua sudut berdebat, versi jujur
- Varian paralel, pesan untuk nanti, lirik, gamifikasi, dua bot berdebat
- Pengingat, konten dari foto, tiru pola gaya
- Lab Iklan: kalkulator balik modal, pembuat iklan Meta, landing page

### Pengaturan dan data
- Persona, preset gaya, pengaturan generate
- Provider AI per pengguna (tambah, aktifkan, uji koneksi)
- Link afiliasi dan program, template deskripsi
- Biaya AI, akun sosial, pencarian lintas data
- Ekspor CSV/JSON, cadangkan, hapus data per kategori

### Branding
- Branding Kit 7 hari (tujuh postingan pembuka akun baru)
- Halaman bio (ekspor HTML mandiri)

## Navigation Structure

Sidebar datar, empat grup: **Mulai di sini** (Dashboard, Fokus Hari Ini, Branding
Akun), **Alur kerja** (Riset, Katalog, Buat Posting, Buat Video, Siap Salin, Antrian
Posting, Produksi Konten), **Pantau** (Arsip Terbit, Kalender, Analitik),
**Sistem** (Eksperimen, Pengaturan). Beberapa menu punya tab di dalam halamannya
(Fokus/Rencana, Analitik/Impor, Pengaturan/Link/Biaya/Akun).

## Data Entities

- **Produk**: create (manual, impor) / read (katalog, cari) / update (edit, tag) /
  delete (hapus, sembunyikan)
- **Konten**: create (generate, batch, lab) / read (antrian, siap salin, arsip) /
  update (edit status, checklist, jadwal) / delete
- **Jadwal kirim**: create / read / cancel
- **Baris performa**: create (impor CSV) / read (analitik) / delete (hapus data)
- **Peta atribusi**: update (sub_id ↔ konten) / read
- **Riset audiens, bank masalah, bank balasan, pelajaran, branding kit**: create /
  read / update / delete di localStorage
- **Akun Threads**: hubungkan / status / putus
- **Provider AI**: tambah / aktifkan / uji / hapus

## Integrations

- **Supabase**: auth, sinkron draft, riwayat, jadwal kirim, metadata landing page
- **Threads API resmi**: hubungkan akun (OAuth), kirim teks terjadwal
- **Provider AI** (OpenAI-compatible, mis. DeepSeek/MiMo): generate konten, analisis
- **Impor berkas**: CSV laporan Shopee Affiliate / TikTok Shop / Tokopedia / generik

## Error, Empty and Loading States

- `/masuk` punya pesan galat dari query `?galat=` dan keadaan "sudah keluar"
- Mode offline menampilkan `offline.html` dengan tombol coba lagi
- Setiap panel AI punya status memuat, pesan galat berbahasa Indonesia, dan keadaan
  kosong ("Tempel dulu konten yang mau diuji", "Kosong. Titipkan dari Antrian…")
- Batas biaya AI bulanan menghentikan panggilan dengan pesan anggaran
- Checklist gate menolak "siap posting" bila ada butir belum dicentang

## Feature Flags and Permission-Gated UI

- `SCRAPING_ENABLED` (default mati) — riset berbasis ambil halaman
- Env Threads (`THREADS_APP_ID`, `THREADS_APP_SECRET`) — panel kirim otomatis hanya
  aktif bila terisi
- Provider AI per pengguna — AI mati bila belum ada kunci aktif
- Status Golden Tick / komisi Shopee Video tidak dilacak di aplikasi (manual)

## Recommended Story Topics

1. **Masuk dan sesi** — gerbang semua rute; jalur magic link dan kata sandi berbeda
2. **Orientasi dan alur harian** — dashboard, bilah alur, tur awal, fokus hari ini
3. **Riset dan peluang** — dari masalah audiens ke produk yang layak
4. **Katalog produk** — tambah, cari, filter tag, favorit, kirim ke produksi
5. **Membuat posting** — alur 4 tahap termasuk utas panjang, carousel, dua penilai
6. **Antrian dan pengiriman** — checklist gate, jadwalkan, kirim, batalkan
7. **Terbit dan arsip** — siap salin, template CTA, kode pelacak, arsip
8. **Analitik dan atribusi** — impor CSV, insight, peta sub_id, rangking sudut
9. **Video dan iklan** — naskah YouTube Create, storyboard, Lab Iklan
10. **Pengaturan dan data** — persona, provider AI, cadangkan, hapus data
11. **Branding dan rencana 21 hari** — akun baru sampai konten harian
12. **Offline dan pemulihan** — sinyal hilang, sesi habis, batas biaya AI
