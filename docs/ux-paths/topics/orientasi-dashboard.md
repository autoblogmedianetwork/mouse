# Topic: Orientasi dan alur harian

## STORY-001: Pertama kali masuk, semua kosong

**Type**: medium
**Topic**: Orientasi dan alur harian
**Persona**: Slem, baru membuat akun, belum punya satu produk pun.
**Goal**: Tahu harus mulai dari mana tanpa bertanya.
**Preconditions**: Sesi aktif, localStorage kosong.
**Ideal path**: 3 langkah — pahami urutan, buka langkah pertama, mulai.
**Alternate paths**: Sidebar "Riset" langsung, atau menu "Katalog" langsung.

### Steps
1. Buka `/` -> Dashboard menampilkan bilah alur, ringkasan kosong, dan tur awal.
2. Baca bilah alur -> Empat langkah bernomor: Riset → Buat Posting → Siap Salin → Arsip Terbit.
3. Ketuk langkah pertama di bilah alur -> Pindah ke `/riset`.
4. Amati tur awal (jika tampil) -> Penjelasan singkat, bisa ditutup.
5. Kembali ke Dashboard -> Ringkasan masih kosong, tetapi ada arahan berikutnya.

### Variations
- Tur awal sudah pernah ditutup (`autothreads-onboarding-selesai`): jangan tampilkan lagi.

### Edge Cases
- Semua kosong sekaligus: apakah ada satu ajakan yang jelas, atau malah banyak tautan setara?
- Dashboard menampilkan pengingat cadangan padahal belum ada data: apakah terasa berisik?

## STORY-002: Membaca ringkasan setelah punya beberapa konten

**Type**: short
**Topic**: Orientasi dan alur harian
**Persona**: Slem, sudah punya 5 konten dan 2 produk.
**Goal**: Tahu apa yang menunggu tanpa membuka semua menu.
**Preconditions**: Ada data konten dan produk.
**Ideal path**: 1 langkah — Dashboard sudah menjawab.
**Alternate paths**: Antrian Posting dan Arsip Terbit memuat informasi serupa.

### Steps
1. Buka `/` -> Ringkasan menunjukkan jumlah konten dan statusnya.
2. Ketuk salah satu angka/kartu -> Masuk ke halaman yang sesuai (mis. `/antrian`).

### Variations
- Ada jadwal kirim hari ini: apakah muncul di Dashboard?

### Edge Cases
- Angka ringkasan tidak cocok dengan isi Antrian: sumber data berbeda (localStorage vs Supabase).
- Data Supabase gagal dimuat: apakah ringkasan tetap tampil dengan penanda?

## STORY-003: Fokus Hari Ini memberi satu langkah

**Type**: short
**Topic**: Orientasi dan alur harian
**Persona**: Slem, punya 10 menit sebelum berangkat kerja.
**Goal**: Tahu satu hal yang harus dikerjakan sekarang.
**Preconditions**: Sudah ada produk di katalog.
**Ideal path**: 2 langkah — buka Fokus, kerjakan, tandai selesai.
**Alternate paths**: Langsung ke `/posting/baru` dari sidebar.

### Steps
1. Buka `/fokus` -> Muncul satu tugas utama, bukan daftar panjang.
2. Kerjakan/langsungkan lewat tombol yang tersedia -> Pindah ke halaman kerja terkait.
3. Tandai selesai -> Tersimpan (`autothreads-fokus-selesai`), tampilan berubah.

### Variations
- Semua selesai: keadaan kosong harus menyarankan esok, bukan layar hampa.
- Tab "Rencana Perdana" (`/rencana`): daftar 21 hari.

### Edge Cases
- Tidak ada produk: tugas hari ini apa? Harus mengarah ke Riset atau Katalog.
- Menandai selesai lalu membatalkan: apakah bisa diurungkan?

## STORY-004: Memakai Rencana Perdana 21 hari

**Type**: medium
**Topic**: Orientasi dan alur harian
**Persona**: Slem, ingin ikut rencana harian agar tidak bingung.
**Goal**: Menyelesaikan hari demi hari tanpa kehilangan jejak.
**Preconditions**: Sudah masuk.
**Ideal path**: 3 langkah — buka tab Rencana, buka hari ini, kerjakan.
**Alternate paths**: Bisa juga lewat menu Fokus Hari Ini → tab Rencana.

### Steps
1. Buka `/fokus` lalu ketuk tab "Rencana Perdana" -> Pindah ke `/rencana`.
2. Lihat daftar 21 hari -> Hari ini ditandai jelas.
3. Buka satu hari -> Instruksi dan target harinya terbaca.
4. Kerjakan lalu kembali -> Progres tersimpan.

### Variations
- Melewatkan tiga hari: apakah penanda "tertinggal" muncul dan bisa dilanjutkan?

### Edge Cases
- Halaman menampilkan 21 kartu sekaligus: beban gulir di HP.
- Progres hilang karena localStorage dibersihkan: ada peringatan cadangan?

## STORY-005: Melihat kalender jadwal sebulan

**Type**: short
**Topic**: Orientasi dan alur harian
**Persona**: Slem, ingin tahu minggu depan bakal posting apa.
**Goal**: Melihat jadwal dalam satu tampilan.
**Preconditions**: Ada konten terjadwal.
**Ideal path**: 2 langkah — buka Kalender, lihat tanggal.
**Alternate paths**: Antrian Posting juga menampilkan status terjadwal.

### Steps
1. Buka `/kalender` -> Tampilan bulan dengan penanda tanggal.
2. Ketuk satu tanggal -> Daftar konten pada tanggal itu.

### Variations
- Bulan kosong: keadaan kosong harus mengarahkan ke Antrian, bukan layar putih.

### Edge Cases
- Jadwal lintas bulan: apakah tetap terlihat di bulan berikutnya?
- Zona waktu: jadwal 23.30 bisa muncul di tanggal berbeda.
