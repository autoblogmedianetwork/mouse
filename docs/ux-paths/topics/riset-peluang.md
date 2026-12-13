# Topic: Riset dan peluang

## STORY-001: Riset audiens dengan persona siap pakai

**Type**: medium
**Topic**: Riset dan peluang
**Persona**: Slem, belum tahu siapa yang mau disasar.
**Goal**: Mendapat gambaran audiens yang bisa dipakai untuk memilih produk.
**Preconditions**: Sesi aktif, provider AI aktif.
**Ideal path**: 3 langkah — pilih persona, jalankan review, baca hasil.
**Alternate paths**: none found

### Steps
1. Buka `/riset` -> Panel input riset dan "Persona siap pakai" tampil.
2. Ketuk salah satu persona -> Kolom riset terisi otomatis.
3. Ketuk tombol analisis/review -> Status memuat, lalu hasil muncul.
4. Baca hasil -> Bagian peluang dan review pasar terpisah jelas.
5. Simpan hasil -> Tersimpan ke bank riwayat riset.

### Variations
- Tempel cepat: menempel teks bebas dari catatan HP lalu dirapikan otomatis.
- Tanpa provider AI: harus ada pesan jelas, bukan tombol yang diam.

### Edge Cases
- Hasil AI keluar sebagai JSON rusak: apakah ada pesan yang bisa ditindaklanjuti?
- Biaya AI bulanan habis: pesan anggaran, bukan "gagal".
- Menjalankan ulang dengan isian sama: apakah menimpa riwayat atau menambah?

## STORY-002: Menemukan masalah audiens lalu menyimpannya

**Type**: short
**Topic**: Riset dan peluang
**Persona**: Slem, mengumpulkan keluhan orang di kolom komentar.
**Goal**: Punya daftar masalah yang bisa dipakai jadi sudut konten.
**Preconditions**: Sudah pernah melakukan riset.
**Ideal path**: 3 langkah — tulis masalah, simpan, lihat di bank masalah.
**Alternate paths**: Bisa juga mulai dari `/lab` bagian "ide dari masalah" (memakai bank yang sama).

### Steps
1. Buka `/riset` -> Bagian bank masalah terlihat.
2. Tambah satu masalah -> Muncul di daftar.
3. Buka `/lab` dan pilih bagian ide dari masalah -> Masalah yang sama tersedia sebagai bahan.

### Variations
- Menghapus masalah -> Hilang dari semua tempat yang memakainya.

### Edge Cases
- Masalah ganda (teks hampir sama): apakah dideteksi atau menumpuk?
- Bank kosong: keadaan kosong harus menjelaskan cara mengisi, bukan hanya "kosong".

## STORY-003: Melihat skor peluang produk

**Type**: medium
**Topic**: Riset dan peluang
**Persona**: Slem, punya tiga calon produk dari Shopee.
**Goal**: Memilih satu yang paling layak diposting.
**Preconditions**: Ada hasil riset/review pasar.
**Ideal path**: 3 langkah — masukkan calon, lihat skor, pilih.
**Alternate paths**: Kalkulator banding produk di `/analitik` membandingkan produk dengan cara berbeda.

### Steps
1. Buka `/riset` -> Bagian peluang produk.
2. Tambah calon produk (nama + catatan) -> Skor peluang dihitung.
3. Bandingkan beberapa calon -> Urutan dari skor tertinggi.
4. Kirim calon terpilih ke Katalog -> Produk muncul di `/katalog`.

### Variations
- Skor sama: apakah ada penjelasan penyusun skor supaya bisa diputuskan?

### Edge Cases
- Data kurang (tanpa harga/komisi): apakah skor tetap keluar tanpa peringatan?
- Skor tinggi tetapi melanggar aturan iklan (mis. klaim kesehatan): tidak terdeteksi di sini.

## STORY-004: Mengimpor banyak produk sekaligus ke Katalog

**Type**: medium
**Topic**: Riset dan peluang
**Persona**: Slem, punya file laporan dari Shopee Affiliate.
**Goal**: Memasukkan banyak produk tanpa mengetik satu per satu.
**Preconditions**: Ada berkas CSV.
**Ideal path**: 4 langkah — buka impor, pilih marketplace, petakan kolom, impor.
**Alternate paths**: Tambah manual satu per satu di `/katalog`.

### Steps
1. Buka `/impor` -> Panel impor dengan pilihan marketplace (Shopee Affiliate, TikTok Shop Affiliate, Tokopedia Affiliate, Format generik).
2. Pilih berkas -> "Membaca berkas…" lalu pratinjau baris.
3. Periksa pemetaan kolom ("Deteksi otomatis") -> Mapping benar atau bisa diubah.
4. Ketuk impor -> "Pemetaan sudah diterapkan." dan produk masuk katalog.

### Variations
- Format tidak dikenal: jatuh ke "Format generik".
- Berkas besar: waktu baca dan umpan balik kemajuan.

### Edge Cases
- Kolom wajib tidak ada (mis. harga): apakah baris dilewati dengan laporan, atau impor gagal seluruhnya?
- Produk duplikat: apakah digabung, dilewati, atau diduplikasi diam-diam?
- Berkas bukan CSV: pesan galat yang jelas.

## STORY-005: Memilih produk dari katalog untuk diposting

**Type**: short
**Topic**: Riset dan peluang
**Persona**: Slem, sudah punya 12 produk, ingin mulai menulis.
**Goal**: Membawa satu produk ke halaman Buat Posting.
**Preconditions**: Katalog berisi produk.
**Ideal path**: 3 langkah — cari, pilih, buka produksi.
**Alternate paths**: `/posting/baru` juga punya pemilih produk sendiri.

### Steps
1. Buka `/katalog` -> Daftar produk dengan pencarian dan filter tag.
2. Ketik nama produk -> Daftar menyempit.
3. Ketuk aksi produksi pada produk -> Pindah ke `/posting/baru` dengan produk terisi.

### Variations
- Memilih beberapa produk sekaligus: `/batch` memproses banyak produk.
- Produk disembunyikan: tidak boleh muncul di pemilih.

### Edge Cases
- Produk tanpa deskripsi: apakah generate tetap jalan dengan kualitas wajar?
- Filter tag aktif lalu pindah halaman: apakah filter tersisa dan membingungkan?
