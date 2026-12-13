# Topic: Katalog produk

## STORY-001: Menambah produk pertama dengan tangan

**Type**: short
**Topic**: Katalog produk
**Persona**: Slem, baru pegang satu produk dari Shopee Affiliate.
**Goal**: Menyimpan produk agar bisa dipakai berulang.
**Preconditions**: Katalog kosong.
**Ideal path**: 3 langkah — buka katalog, isi formulir, simpan.
**Alternate paths**: `/impor` untuk banyak produk sekaligus.

### Steps
1. Buka `/katalog` -> Keadaan kosong dengan satu ajakan menambah produk.
2. Isi formulir (nama, harga, komisi, tautan afiliasi, deskripsi) -> Tombol simpan aktif.
3. Simpan -> Produk muncul di daftar, keadaan kosong hilang.
4. Ketuk produk -> Detail produk terbuka.

### Variations
- Menempel tautan afiliasi lengkap dengan `?sub_id=` yang sudah ada: harus ditangani, bukan menghasilkan tautan rusak.
- Deskripsi panjang hasil salin dari Shopee: dirapikan oleh pembersih deskripsi.

### Edge Cases
- Tautan bukan tautan afiliasi (mis. tautan pendek bit.ly): harus ditolak atau diperingatkan.
- Harga atau komisi kosong: apakah produk tetap bisa dipakai menghitung cuan?
- Simpan dua kali cepat: jangan buat dua produk.

## STORY-002: Mencari dan memfilter dengan tag

**Type**: short
**Topic**: Katalog produk
**Persona**: Slem, punya 25 produk lintas kategori.
**Goal**: Menemukan produk kategori dapur saja.
**Preconditions**: Banyak produk dengan tag berbeda.
**Ideal path**: 2 langkah — ketik atau ketuk chip tag.
**Alternate paths**: `/cari` mencari lintas seluruh data (produk, konten, catatan).

### Steps
1. Buka `/katalog` -> Kolom pencarian dan chip tag terlihat.
2. Ketik "dapur" atau ketuk chip "Tag:" -> Daftar menyempit.
3. Bersihkan filter -> Daftar penuh kembali.

### Variations
- Filter tag plus pencarian teks bersamaan: keduanya berlaku, hasil masih masuk akal.
- Tidak ada hasil: keadaan "tidak ditemukan" dengan cara menghapus filter.

### Edge Cases
- Chip tag terlalu banyak: baris membungkus dan mendorong daftar ke bawah di HP.
- Filter tetap aktif setelah kembali dari halaman lain: pengguna bingung produk "hilang".

## STORY-003: Menandai favorit lalu mengirim ke produksi

**Type**: medium
**Topic**: Katalog produk
**Persona**: Slem, memilih konten yang layak diproduksi minggu ini.
**Goal**: Menandai produk dan membawanya ke halaman produksi.
**Preconditions**: Ada minimal dua produk.
**Ideal path**: 3 langkah — tandai, pilih, kirim.
**Alternate paths**: `/posting/baru` dengan pemilih produk sendiri; `/batch` untuk banyak produk.

### Steps
1. Buka `/katalog` -> Daftar produk dengan aksi per baris.
2. Tandai favorit pada dua produk -> Status favorit tersimpan.
3. Pilih produk lalu ketuk aksi produksi -> Pindah ke `/posting/baru` atau `/batch`.

### Variations
- Memilih produk yang disembunyikan: tidak boleh ikut.

### Edge Cases
- Mengirim tanpa memilih apa pun: tombol harus mati atau memberi pesan.
- Favorit hilang setelah muat ulang: sumber data tidak konsisten.

## STORY-004: Menyembunyikan dan menghapus produk

**Type**: short
**Topic**: Katalog produk
**Persona**: Slem, produk lama sudah tidak dijual.
**Goal**: Membersihkan katalog tanpa kehilangan riwayat performa.
**Preconditions**: Ada produk dengan riwayat konten.
**Ideal path**: 3 langkah — buka detail, pilih sembunyikan/hapus, konfirmasi.
**Alternate paths**: "Hapus data" di `/pengaturan` menghapus kategori sekaligus.

### Steps
1. Buka detail produk -> Aksi sembunyikan dan hapus tersedia.
2. Pilih hapus -> Muncul konfirmasi yang menyebut akibatnya.
3. Konfirmasi -> Produk hilang dari daftar.

### Variations
- Sembunyikan: tetap ada, tetapi tidak muncul di pemilih produksi.

### Edge Cases
- Menghapus produk yang punya konten terjadwal: jadwal ikut rusak? Harus diperingatkan.
- Membatalkan konfirmasi: tidak ada perubahan apa pun.
- Hapus massal: risiko salah klik; apakah perlu konfirmasi berbeda?

## STORY-005: Menduplikasi produk untuk varian baru

**Type**: short
**Topic**: Katalog produk
**Persona**: Slem, produk sama tetapi warna berbeda.
**Goal**: Membuat salinan cepat lalu mengubah beberapa kolom.
**Preconditions**: Ada satu produk lengkap.
**Ideal path**: 3 langkah — duplikat, ubah, simpan.
**Alternate paths**: none found

### Steps
1. Buka detail produk -> Aksi duplikat.
2. Ketuk duplikat -> Salinan muncul dengan penanda pembeda.
3. Ubah nama dan tautan, simpan -> Dua produk terpisah.

### Edge Cases
- Salinan membawa sub_id yang sama: pelacakan jadi rancu.
- Duplikat berulang cepat: menumpuk banyak salinan identik.

## STORY-006: Menambah produk tanpa tautan afiliasi dulu

**Type**: short
**Topic**: Katalog produk
**Persona**: Slem, produk belum disetujui program afiliasi.
**Goal**: Menyimpan idenya sekarang, tautan menyusul.
**Preconditions**: Sudah masuk.
**Ideal path**: 3 langkah — simpan tanpa tautan, isi nanti, peringatan hilang.
**Alternate paths**: none found

### Steps
1. Tambah produk dengan nama dan harga saja -> Tersimpan walau tautan kosong.
2. Buka detail -> Ada penanda bahwa tautan belum ada.
3. Isi tautan -> Penanda hilang.

### Edge Cases
- Produk tanpa tautan dipakai untuk generate konten: hasil menyebut tautan yang tidak ada?
- Periksa kepatuhan di halaman posting: apakah menandai "tautan belum ada"?
