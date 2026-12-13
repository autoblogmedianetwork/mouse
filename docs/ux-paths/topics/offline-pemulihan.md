# Topic: Offline dan pemulihan

## STORY-001: Membuka aplikasi tanpa sinyal

**Type**: short
**Topic**: Offline dan pemulihan
**Persona**: Slem, di perjalanan, sinyal hilang.
**Goal**: Tetap melihat catatan dan draft, atau setidaknya tahu keadaannya.
**Preconditions**: Aplikasi pernah dibuka (service worker terpasang).
**Ideal path**: 1 langkah — halaman offline atau versi tersimpan tampil.
**Alternate paths**: `public/offline.html` sebagai halaman cadangan.

### Steps
1. Matikan data, buka aplikasi -> Halaman offline atau versi cache tampil.
2. Baca pesan -> Menjelaskan bahwa ini bukan galat aplikasi.
3. Nyalakan sinyal, ketuk coba lagi -> Halaman normal kembali.

### Edge Cases
- Membuka halaman yang belum pernah dikunjungi: harus jatuh ke halaman offline, bukan galat peramban.
- Pengguna menyimpan draft offline lalu masuk lagi: apakah draf masih ada?
- Versi cache lama setelah pembaruan: pengguna melihat UI lama tanpa tahu.

## STORY-002: Pengiriman terjadwal gagal dan harus dicoba lagi

**Type**: medium
**Topic**: Offline dan pemulihan
**Persona**: Slem, jadwal jam 07.00 tetapi token Threads kedaluwarsa.
**Goal**: Tahu kegagalan dan bisa mengirim ulang tanpa kehilangan konten.
**Preconditions**: Ada jadwal jatuh tempo.
**Ideal path**: 3 langkah — lihat status gagal, perbaiki akun, kirim ulang.
**Alternate paths**: Kirim manual lewat Siap Salin.

### Steps
1. Buka aplikasi -> Pengirim tertunda berjalan.
2. Lihat kartu -> Status "gagal" dengan alasan yang bisa dibaca manusia.
3. Buka `/akun` -> Hubungkan ulang Threads.
4. Kembali ke antrian, jalankan "Proses sekarang" -> Konten terkirim.

### Edge Cases
- Alasan gagal berisi kode mentah dari API: tidak bisa ditindaklanjuti.
- Gagal berulang setiap buka aplikasi: percobaan tanpa batas dan tanpa peringatan.
- Konten terkirim tetapi status gagal (balapan): duplikat di Threads.

## STORY-003: Biaya AI mencapai batas bulanan

**Type**: short
**Topic**: Offline dan pemulihan
**Persona**: Slem, sedang produktif di akhir bulan.
**Goal**: Tahu kenapa semua tombol generate berhenti, dan apa pilihannya.
**Preconditions**: Anggaran AI habis.
**Ideal path**: 1 langkah — pesan yang sama di semua tempat, plus jalan keluar.
**Alternate paths**: Alur video YouTube Create yang tidak memakai AI tetap jalan.

### Steps
1. Ketuk generate di `/posting/baru` -> Pesan anggaran, bukan galat umum.
2. Buka `/biaya` -> Angka menunjukkan batas tercapai.
3. Ubah batas atau ganti provider -> Generate kembali berjalan.

### Edge Cases
- Pesan berbeda di tiap fitur: pengguna mengira aplikasi rusak sebagian.
- Batas tercapai saat batch berjalan: sisanya harus dihentikan dengan laporan, bukan diam.

## STORY-004: Data lokal hilang setelah membersihkan peramban

**Type**: short
**Topic**: Offline dan pemulihan
**Persona**: Slem, membersihkan data peramban tanpa berpikir.
**Goal**: Memulihkan dari cadangan.
**Preconditions**: Pernah membuat cadangan.
**Ideal path**: 3 langkah — tahu data hilang, pulihkan dari cadangan, verifikasi.
**Alternate paths**: Data Supabase (riwayat, jadwal) mungkin masih ada.

### Steps
1. Buka aplikasi -> Semua kosong seperti pengguna baru.
2. Buka `/pengaturan` -> Bagian pemulihan/cadangan.
3. Pulihkan berkas cadangan -> Data kembali.

### Edge Cases
- Tidak ada jalur impor cadangan di UI: pengguna tidak punya cara pulih — ini risiko besar.
- Sebagian data pulih (produk ada, konten hilang): tidak jelas apa yang dipulihkan.
- Pengingat cadangan di Dashboard diabaikan berbulan-bulan: tidak ada peringatan tegas.
