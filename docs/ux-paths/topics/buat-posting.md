# Topic: Membuat posting

## STORY-001: Membuat satu posting dari nol lewat empat tahap

**Type**: medium
**Topic**: Membuat posting
**Persona**: Slem, punya satu produk dan ingin satu konten Threads hari ini.
**Goal**: Sampai di tahap preview dengan teks siap salin.
**Preconditions**: Ada produk di katalog, provider AI aktif.
**Ideal path**: 4 tahap — produk, analisis/ide, generate, preview.
**Alternate paths**: `/batch` membuat banyak konten sekaligus; `/lab` punya gerbang sendiri yang berakhir di antrian yang sama.

### Steps
1. Buka `/posting/baru` -> Tahap 1 "Produk" dengan pemilih produk.
2. Pilih produk -> Tahap 2 terbuka dengan analisis/ide.
3. Ketuk analisis -> Muncul beberapa sudut konten; pilih satu.
4. Ketuk generate -> Status memuat dengan indikasi tahap.
5. Hasil muncul di tahap preview -> Ada teks utama dan ajakan.
6. Ubah satu baris teks -> Perubahan tersimpan di draf.

### Variations
- Provider AI mati di tengah jalan: pesan galat jelas plus tombol coba lagi.
- Anggaran AI habis: pesan anggaran, bukan "gagal generate".
- Keluar lalu kembali: draf terakhir dipulihkan dari localStorage.

### Edge Cases
- Tahap 1 dilewati (produk kosong): tombol lanjut harus menolak dengan alasan.
- Teks melewati batas karakter: status editor menandai, bukan memotong diam-diam.
- Mundur ke tahap sebelumnya lalu maju lagi: jangan kehilangan hasil.

## STORY-002: Menguji konten dengan uji psikologi sebelum posting

**Type**: short
**Topic**: Membuat posting
**Persona**: Slem, ragu tulisannya terlalu datar.
**Goal**: Tahu skor hook dan apa yang harus diperbaiki.
**Preconditions**: Sudah ada teks di tahap preview.
**Ideal path**: 2 langkah — buka uji, baca skor dan saran.
**Alternate paths**: `/lab` bagian "uji konten" memakai penilai yang sama.

### Steps
1. Di tahap preview, buka panel uji psikologi -> Skor 0-100 dan prinsip yang terdeteksi.
2. Baca prinsip terlarang yang muncul -> Ada penanda bila teks memakai trik terlarang.
3. Perbaiki teks -> Skor berubah saat diuji ulang.

### Variations
- Teks kosong: keadaan kosong menyuruh menempel teks dulu.
- Teks sangat pendek: skor tetap keluar dengan catatan.

### Edge Cases
- Skor rendah tetapi pengguna tetap ingin lanjut: tidak boleh menghalangi.
- Skor tinggi padahal melanggar aturan iklan: dua lapisan menilai hal berbeda, pengguna bisa salah paham.

## STORY-003: Memeriksa kepatuhan dengan konteks iklan

**Type**: medium
**Topic**: Membuat posting
**Persona**: Slem, akan memakai konten ini untuk iklan berbayar.
**Goal**: Memastikan tidak melanggar syarat Shopee sebelum uang keluar.
**Preconditions**: Ada teks dan tautan.
**Ideal path**: 3 langkah — ganti konteks ke iklan, periksa, benahi temuan.
**Alternate paths**: none found

### Steps
1. Buka panel periksa kepatuhan di tahap preview -> Pilihan konteks organik/iklan.
2. Ganti ke konteks iklan -> Aturan tambahan aktif (mis. wajib `#publi`, kata kunci merek terlarang, tanpa pemendek tautan).
3. Ketuk periksa -> Daftar temuan per aturan, masing-masing dengan alasan.
4. Perbaiki teks sesuai temuan -> Temuan berkurang saat diperiksa lagi.

### Variations
- Konteks organik: aturan yang tidak berlaku disembunyikan agar tidak berisik.

### Edge Cases
- Temuan "klaim kesehatan" pada kalimat kiasan: salah tuduh? Harus bisa dinilai manusia.
- Teks memuat "Shopee" di bagian kata kunci iklan: harus ditandai tegas.
- Menemukan 6 temuan sekaligus: tampilan harus bisa dipindai, bukan dinding teks.

## STORY-004: Menulis utas panjang sebagai lampiran

**Type**: medium
**Topic**: Membuat posting
**Persona**: Slem, ingin cerita panjang yang tidak muat di satu posting.
**Goal**: Satu utas rapi yang tinggal ditempel berurutan.
**Preconditions**: Ada draf posting.
**Ideal path**: 3 langkah — buka utas, isi, salin per bagian.
**Alternate paths**: `/lab` bagian "utas panjang" menghasilkan utas tanpa draf produk.

### Steps
1. Dari draf, buka "Utas panjang" -> Kolom per bagian dengan penomoran.
2. Isi/bangkitkan bagian-bagian -> Setiap bagian menunjukkan sisa karakter.
3. Salin bagian pertama, lalu berikutnya -> Urutan jelas, tidak tertukar.

### Variations
- Bagian melebihi batas Threads (500 karakter): ditandai sebelum disalin.

### Edge Cases
- Menyalin semua sekaligus untuk ditempel di Threads: Threads tidak mendukung satu tempel jadi utas — apakah UI menjelaskan?
- Bagian kosong di tengah: apakah ikut tersalin sebagai bagian kosong?

## STORY-005: Menyusun carousel dengan beberapa slide

**Type**: medium
**Topic**: Membuat posting
**Persona**: Slem, ingin konten bergambar.
**Goal**: Slide berurutan dengan teks pendek per slide.
**Preconditions**: Ada draf.
**Ideal path**: 4 langkah — buka editor slide, isi, urutkan, lihat pratinjau.
**Alternate paths**: none found

### Steps
1. Buka editor carousel -> Slide pertama kosong dengan kolom teks.
2. Isi slide pertama -> Pratinjau memperbarui tampilan.
3. Tambah slide, isi -> Nomor slide bertambah urut.
4. Ubah urutan atau hapus slide -> Pratinjau ikut berubah.

### Variations
- Slide dengan teks terlalu panjang: harus dipotong atau diperingatkan.

### Edge Cases
- Menghapus semua slide: keadaan kosong dengan cara menambah lagi.
- Menyalin pratinjau: apakah yang disalin teks atau gambar? Harus jelas.

## STORY-006: Memakai preset gaya dan persona bernama

**Type**: short
**Topic**: Membuat posting
**Persona**: Slem, ingin suara "Pak Slem" konsisten di semua konten.
**Goal**: Tidak mengetik ulang arahan gaya setiap kali.
**Preconditions**: Ada preset tersimpan di `/pengaturan`.
**Ideal path**: 2 langkah — pilih preset, generate.
**Alternate paths**: Panel preset gaya juga muncul di dalam alur posting.

### Steps
1. Di tahap analisis/generate, buka panel preset gaya -> Daftar preset dan persona.
2. Pilih "Pak Slem" -> Penanda aktif terlihat.
3. Generate -> Hasil mengikuti gaya terpilih.

### Variations
- Tidak ada preset: keadaan kosong mengarah ke `/pengaturan`.

### Edge Cases
- Preset dihapus saat sedang dipakai: generate berikutnya harus jatuh ke gaya bawaan tanpa galat.
- Dua preset mirip: apakah pengguna bisa membedakan sebelum memilih?
