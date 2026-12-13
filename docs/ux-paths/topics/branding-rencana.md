# Topic: Branding dan rencana 21 hari

## STORY-001: Menyusun Branding Kit 7 hari untuk akun baru

**Type**: medium
**Topic**: Branding dan rencana 21 hari
**Persona**: Slem, akun Threads baru, belum punya identitas.
**Goal**: Tujuh postingan pembuka yang saling menopang.
**Preconditions**: Provider AI aktif, persona terisi.
**Ideal path**: 3 langkah — isi bahan, bangkitkan, salin per hari.
**Alternate paths**: none found

### Steps
1. Buka `/branding` -> Formulir bahan (bidang, sudut, siapa pembacanya).
2. Ketuk bangkitkan -> Tujuh hari hasil dengan tema berbeda.
3. Baca satu hari -> Teks siap tempel dan catatan visual.
4. Salin satu hari -> Masuk papan klip.
5. Simpan hasil -> Tersimpan (`autothreads-branding-hasil`).

### Variations
- Membangkitkan ulang: menimpa atau menambah hasil lama?

### Edge Cases
- Bahan kosong: tombol harus menolak atau memakai bawaan yang wajar.
- Hasil memakai klaim berlebihan: tidak ada pemeriksa kepatuhan di sini.
- Halaman panjang 7 hari: salin per hari harus mudah di HP.

## STORY-002: Membuat halaman bio lalu mengunduhnya

**Type**: short
**Topic**: Branding dan rencana 21 hari
**Persona**: Slem, butuh satu tautan untuk bio Threads.
**Goal**: Halaman HTML mandiri berisi daftar produk pilihan.
**Preconditions**: Ada produk favorit.
**Ideal path**: 3 langkah — pilih produk, lihat pratinjau, unduh.
**Alternate paths**: Landing page di Lab Iklan (tujuan iklan, bukan bio).

### Steps
1. Buka `/link` -> Pembuat halaman bio.
2. Pilih produk dan urutan -> Pratinjau memperbarui.
3. Unduh HTML -> Berkas untuk diunggah sendiri.

### Edge Cases
- Tanpa produk terpilih: keadaan kosong, bukan halaman kosong terunduh.
- Tautan di halaman bio memakai pemendek: harus ditolak.
- Pengguna mengira sudah online otomatis: UI harus tegas.

## STORY-003: Mengikuti rencana 21 hari menuju komisi pertama

**Type**: long
**Topic**: Branding dan rencana 21 hari
**Persona**: Slem, targetnya satu komisi pertama dalam 21 hari.
**Goal**: Menjalankan rencana harian tanpa kehilangan arah.
**Preconditions**: Sudah masuk, akun kosong.
**Ideal path**: 5 langkah — hari 1 orientasi, hari 2 riset, hari 3 katalog, hari 4 posting, hari 5 cek.
**Alternate paths**: Fokus Hari Ini menampilkan satu tugas harian.

### Steps
1. Buka `/rencana` -> Hari 1 dengan instruksi.
2. Kerjakan instruksi hari 1 -> Tautan ke halaman kerja yang dimaksud.
3. Kembali, tandai selesai -> Hari 2 menjadi aktif.
4. Ulangi untuk hari 2-5 -> Progres tersimpan per hari.
5. Buka Dashboard -> Kemajuan terlihat ringkas.

### Variations
- Melewatkan satu hari: penanda tertinggal dan cara mengejar.

### Edge Cases
- Instruksi hari ke-14 mengasumsikan data yang sudah dihapus: alur buntu tanpa penjelasan.
- Progres hanya di localStorage: hilang saat ganti perangkat.

## STORY-004: Menyimpan dan memakai ulang pelajaran dari konten lampau

**Type**: short
**Topic**: Branding dan rencana 21 hari
**Persona**: Slem, menemukan pola yang berhasil.
**Goal**: Pola itu bisa dipakai lagi tanpa mengingat-ingat.
**Preconditions**: Ada konten terbit.
**Ideal path**: 3 langkah — catat pelajaran, simpan, munculkan saat membuat konten.
**Alternate paths**: Bank balasan dan bank masalah memakai pola penyimpanan yang sama.

### Steps
1. Buka panel pelajaran (Bedah postingan di `/lab`) -> Kolom catatan.
2. Tulis satu pelajaran -> Tersimpan (`autothreads-pelajaran`).
3. Buat konten baru -> Pelajaran tersedia sebagai pengingat.

### Edge Cases
- Pelajaran menumpuk tanpa pencarian: sulit dipakai lagi.
- Pelajaran bertentangan satu sama lain: tidak ada penanda konflik.
