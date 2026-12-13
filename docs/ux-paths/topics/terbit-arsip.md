# Topic: Terbit dan arsip

## STORY-001: Menyalin utas siap tempel ke Threads

**Type**: short
**Topic**: Terbit dan arsip
**Persona**: Slem, siap posting manual dari HP.
**Goal**: Menyalin teks lengkap dengan tautan dan tag tanpa merusak format.
**Preconditions**: Ada konten berstatus siap.
**Ideal path**: 2 langkah — buka Siap Salin, ketuk salin.
**Alternate paths**: Dari `/antrian` kartu juga bisa disalin.

### Steps
1. Buka `/siap-copas` -> Daftar konten siap, dipisah "Terjadwal hari ini" dan "Cadangan tanpa jadwal".
2. Ketuk "Salin" pada satu kartu -> Teks masuk papan klip, ada konfirmasi.
3. Tempel di Threads -> Format, tautan, dan `#publi` utuh.

### Variations
- Konten dengan utas (lebih dari satu bagian): salin per bagian.

### Edge Cases
- Papan klip ditolak peramban (HTTP, izin): harus ada jalur cadangan, mis. pilih teks manual.
- Tautan terpotong oleh pemendek: dilarang, harus tetap tautan asli.
- Kartu terlalu banyak: yang paling relevan (hari ini) harus di atas.

## STORY-002: Menyisipkan template CTA pribadi

**Type**: short
**Topic**: Terbit dan arsip
**Persona**: Slem, ingin ajakan yang konsisten.
**Goal**: Menambahkan CTA tanpa mengetik ulang.
**Preconditions**: Ada template di `/template`.
**Ideal path**: 2 langkah — pilih template, sisipkan.
**Alternate paths**: Template juga bisa disalin langsung dari `/template`.

### Steps
1. Buka kartu di `/siap-copas` -> Pemilih template CTA.
2. Pilih satu template -> Teks ajakan ditambahkan ke bagian akhir.
3. Salin -> Hasil termasuk CTA.

### Variations
- Template kosong: keadaan kosong mengarah ke `/template`.

### Edge Cases
- CTA membuat teks melewati batas Threads: harus diperingatkan sebelum disalin.
- CTA berisi tautan pendek: harus ditolak sesuai aturan afiliasi.

## STORY-003: Menempelkan kode pelacak sub_id

**Type**: short
**Topic**: Terbit dan arsip
**Persona**: Slem, ingin tahu konten mana yang menghasilkan komisi.
**Goal**: Tautan membawa penanda yang benar.
**Preconditions**: Ada panduan pelacak di `/antrian`.
**Ideal path**: 3 langkah — baca format, tempel kode, salin tautan.
**Alternate paths**: `lib/performa/panduan-sub-id.ts` juga dipakai di Analitik saat memetakan.

### Steps
1. Buka panduan pelacak di `/antrian` -> Format 5 segmen dan aturan penempatan Sub ID 1.
2. Ketuk untuk menempelkan kode ke tautan kartu -> Tautan berubah membawa sub_id.
3. Salin tautan -> Bentuk akhir benar.

### Variations
- Tautan sudah punya sub_id: harus menimpa dengan konfirmasi, bukan menumpuk.

### Edge Cases
- Pengguna memakai pemendek tautan agar rapi: ditolak, dengan alasan aturan.
- Kode mengandung spasi/karakter aneh: harus dibersihkan.

## STORY-004: Melihat arsip terbit dan status akhir

**Type**: short
**Topic**: Terbit dan arsip
**Persona**: Slem, ingin tahu konten mana yang benar-benar terkirim.
**Goal**: Melihat riwayat dengan waktu, mode, dan status.
**Preconditions**: Ada konten yang sudah dikirim.
**Ideal path**: 2 langkah — buka arsip, baca baris.
**Alternate paths**: `/riwayat` (Supabase) menampilkan data serupa.

### Steps
1. Buka `/arsip` -> Tabel dengan waktu, mode (manual/otomatis), status akhir.
2. Urutkan atau filter -> Daftar berubah sesuai pilihan.
3. Buka satu baris -> Teks asli bisa dibaca/diambil.

### Variations
- Arsip kosong: keadaan kosong mengarah ke Antrian.

### Edge Cases
- Arsip dan Riwayat berbeda isi (localStorage vs Supabase): dua sumber kebenaran terlihat jelas oleh pengguna.
- Konten gagal kirim: apakah masuk arsip dengan status gagal dan alasan?

## STORY-005: Mencari satu konten lama di seluruh data

**Type**: short
**Topic**: Terbit dan arsip
**Persona**: Slem, ingat pernah menulis tentang "rak dapur".
**Goal**: Menemukan konten itu tanpa membuka menu satu per satu.
**Preconditions**: Ada konten di beberapa tempat.
**Ideal path**: 2 langkah — buka pencarian, ketik.
**Alternate paths**: Pencarian lokal di `/katalog` dan di `/antrian` (cakupan berbeda).

### Steps
1. Buka `/cari` -> Kolom pencarian lintas data.
2. Ketik "rak" -> Hasil dikelompokkan per jenis (produk, konten).
3. Ketuk hasil -> Masuk ke halaman asalnya.

### Variations
- Tidak ada hasil: saran menghapus filter atau mencoba kata lain.

### Edge Cases
- Hasil hanya mencari localStorage, bukan Supabase: pengguna tidak tahu batasnya.
- Kata kunci dengan huruf besar/kecil dan ejaan berbeda: harus tetap cocok.
