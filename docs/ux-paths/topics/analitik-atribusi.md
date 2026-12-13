# Topic: Analitik dan atribusi

## STORY-001: Mengimpor laporan performa dari Shopee

**Type**: medium
**Topic**: Analitik dan atribusi
**Persona**: Slem, baru mengunduh laporan komisi bulan ini.
**Goal**: Melihat komisi, GMV, dan produk terlaris di aplikasi.
**Preconditions**: Ada berkas CSV dari Shopee Affiliate.
**Ideal path**: 4 langkah — buka impor, pilih berkas, periksa pemetaan, impor.
**Alternate paths**: `/impor` (produk) berbeda tujuan tetapi tampilan serupa — mudah tertukar.

### Steps
1. Buka `/analitik` lalu tab impor -> Panel unggah berkas.
2. Pilih berkas CSV -> Pratinjau beberapa baris pertama.
3. Periksa pemetaan kolom ("Deteksi otomatis") -> Bisa diubah manual bila salah.
4. Ketuk impor -> Baris masuk, ringkasan diperbarui.

### Variations
- Berkas format TikTok Shop / Tokopedia: pemilihan marketplace mengubah pemetaan.

### Edge Cases
- Berkas berisi ribuan baris: waktu proses dan umpan balik.
- Kolom komisi berisi "Rp 12.500" dan "12,500": harus dinormalkan.
- Impor berkas yang sama dua kali: duplikasi baris performa.

## STORY-002: Membaca ringkasan komisi dan tren

**Type**: short
**Topic**: Analitik dan atribusi
**Persona**: Slem, ingin tahu apakah strateginya bergerak.
**Goal**: Satu layar menjawab "ada kemajuan atau tidak".
**Preconditions**: Ada data performa.
**Ideal path**: 1 langkah — buka Analitik.
**Alternate paths**: Dashboard juga menampilkan angka ringkas.

### Steps
1. Buka `/analitik` -> Kartu komisi, GMV, jumlah klik/pesanan, tren bulanan.
2. Baca tren -> Perubahan dibanding periode sebelumnya terlihat.
3. Ketuk bagian produk terlaris -> Daftar produk dengan kontribusi.

### Variations
- Hanya satu bulan data: tren tidak bisa membandingkan — harus dinyatakan.

### Edge Cases
- Angka nol karena data kosong, bukan karena tidak ada penjualan: harus dibedakan.
- Angka berbeda dari dashboard Shopee: apakah ada catatan periode/zona waktu?

## STORY-003: Memetakan sub_id ke konten

**Type**: medium
**Topic**: Analitik dan atribusi
**Persona**: Slem, ingin tahu konten mana yang menghasilkan klik.
**Goal**: Setiap baris performa bisa dilacak ke satu konten.
**Preconditions**: Ada baris performa dengan sub_id, ada konten di antrian.
**Ideal path**: 3 langkah — buka peta, cocokkan, simpan.
**Alternate paths**: Rangking sudut (`/analitik`) memakai peta ini untuk menilai sudut.

### Steps
1. Buka bagian peta atribusi -> Baris sub_id yang belum dikenali.
2. Pilih konten untuk satu sub_id -> Terhubung.
3. Lihat insight atribusi -> Per gaya pembuka dan posisi link.

### Variations
- sub_id tidak dikenal (mis. dari konten lama): ditandai "tidak dikenal" dan bisa dipetakan manual.

### Edge Cases
- Satu sub_id dipakai dua konten: harus ditolak atau diperingatkan.
- Data performa dihapus: peta menggantung tanpa sumber.

## STORY-004: Melihat rangking sudut konten

**Type**: medium
**Topic**: Analitik dan atribusi
**Persona**: Slem, punya 8 konten dengan sudut berbeda.
**Goal**: Tahu sudut mana yang harus dilanjutkan.
**Preconditions**: Ada data performa dan konten terpetakan.
**Ideal path**: 2 langkah — buka rangking, baca putusan.
**Alternate paths**: none found

### Steps
1. Buka `/analitik` bagian rangking sudut -> Tabel dengan putusan per sudut.
2. Baca putusan: `lanjutkan`, `uji-lagi`, `ganti-sudut`, atau `belum-data`.
3. Saring yang "belum-data" -> Daftar konten yang perlu diposting lagi.

### Variations
- Data terlalu sedikit: putusan harus `belum-data`, bukan menebak.

### Edge Cases
- Semua baris `belum-data`: pengguna bisa mengira fitur rusak.
- Dua sudut dengan hasil sama: apakah tampilan membantu memilih, atau hanya menyajikan angka?

## STORY-005: Menghitung potensi cuan satu produk

**Type**: short
**Topic**: Analitik dan atribusi
**Persona**: Slem, mempertimbangkan produk baru.
**Goal**: Tahu berapa yang masuk setelah komisi dan biaya.
**Preconditions**: Ada produk dengan harga dan komisi.
**Ideal path**: 3 langkah — buka kalkulator, isi, baca hasil.
**Alternate paths**: Kalkulator iklan di `/lab` menghitung balik modal dari sisi lain.

### Steps
1. Buka kalkulator di `/analitik` -> Kolom harga, komisi, jumlah pesanan.
2. Isi angka -> Hasil langsung berubah.
3. Baca rincian -> Komisi kotor, potongan, dan hasil bersih terpisah.

### Edge Cases
- Komisi dalam persen vs rupiah: salah isian menghasilkan angka menyesatkan.
- Biaya iklan dimasukkan: apakah kalkulator memperingatkan bila rugi?
- Angka nol/negatif: ditolak dengan pesan.

## STORY-006: Membandingkan dua produk berdampingan

**Type**: short
**Topic**: Analitik dan atribusi
**Persona**: Slem, bingung antara dua produk mirip.
**Goal**: Melihat mana yang lebih untung per usaha.
**Preconditions**: Dua produk di katalog.
**Ideal path**: 2 langkah — pilih dua, lihat perbandingan.
**Alternate paths**: Skor peluang di `/riset` memberi urutan, bukan perbandingan berdampingan.

### Steps
1. Buka kalkulator banding -> Pilih dua produk.
2. Lihat tabel -> Baris perbandingan per kriteria, pemenang ditandai.

### Edge Cases
- Produk tanpa data lengkap: perbandingan harus menyebut data yang kurang.
- Hasil seri: apakah menyarankan kriteria lain?
