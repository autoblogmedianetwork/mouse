# Topic: Pengaturan dan data

## STORY-001: Menambah provider AI dan mengujinya

**Type**: medium
**Topic**: Pengaturan dan data
**Persona**: Slem, baru membeli kunci API DeepSeek.
**Goal**: AI bisa dipakai untuk generate konten.
**Preconditions**: Punya kunci API.
**Ideal path**: 4 langkah — tambah provider, isi kunci, uji, aktifkan.
**Alternate paths**: none found

### Steps
1. Buka `/pengaturan` -> Manajer provider AI.
2. Tambah provider -> Formulir nama, alamat dasar API, model, kunci.
3. Ketuk uji koneksi -> Hasil sukses atau pesan galat berbahasa manusia.
4. Aktifkan provider -> Penanda aktif di daftar.
5. Coba generate satu konten -> Berhasil memakai provider itu.

### Variations
- Kunci salah: pesan galat harus menyebut kunci, bukan "gagal".
- Model tidak dikenal: daftar model atau kolom bebas?

### Edge Cases
- Menyimpan kunci di perangkat vs server: apakah pengguna tahu di mana kuncinya disimpan?
- Dua provider aktif sekaligus: mana yang dipakai?
- Mengedit provider yang sedang aktif: apakah langsung berlaku?

## STORY-002: Mengubah persona dan preset gaya

**Type**: short
**Topic**: Pengaturan dan data
**Persona**: Slem, ingin suara tulisannya lebih pendek dan langsung.
**Goal**: Semua generate berikutnya mengikuti gaya baru.
**Preconditions**: Ada persona tersimpan.
**Ideal path**: 3 langkah — buka pengaturan, ubah, simpan.
**Alternate paths**: Panel preset gaya di dalam alur posting.

### Steps
1. Buka `/pengaturan` -> Bagian persona/preset gaya.
2. Ubah teks arahan gaya -> Kolom dengan batas panjang.
3. Simpan -> Generate berikutnya memakai gaya baru.

### Edge Cases
- Menyimpan teks arahan terlalu panjang: dipotong atau ditolak?
- Mengosongkan persona: generate tetap jalan dengan gaya bawaan?

## STORY-003: Mengatur link afiliasi dan template deskripsi

**Type**: short
**Topic**: Pengaturan dan data
**Persona**: Slem, punya beberapa program afiliasi.
**Goal**: Menyimpan tautan dan template agar tidak dicari tiap kali.
**Preconditions**: Sudah masuk.
**Ideal path**: 3 langkah — buka tab Link, tambah, simpan.
**Alternate paths**: `/link` menjadi halaman sendiri di sidebar.

### Steps
1. Buka `/pengaturan` lalu bagian Link dan Template -> Daftar saat ini.
2. Tambah satu program afiliasi (nama + tautan) -> Muncul di daftar.
3. Tambah template deskripsi -> Tersedia di pemilih saat membuat konten.

### Edge Cases
- Tautan pendek (bit.ly) ditolak sesuai aturan — apakah alasannya dijelaskan?
- Template dengan placeholder yang tidak dikenal: dibiarkan apa adanya?

## STORY-004: Melihat biaya AI bulan ini

**Type**: short
**Topic**: Pengaturan dan data
**Persona**: Slem, takut tagihan membengkak.
**Goal**: Tahu berapa yang sudah dipakai dan sisa batas.
**Preconditions**: Sudah pernah generate.
**Ideal path**: 2 langkah — buka biaya, baca angka.
**Alternate paths**: Halaman `/biaya` juga dapat dibuka langsung dari sidebar.

### Steps
1. Buka `/biaya` -> Biaya terekam per pemakaian dan total bulan ini.
2. Lihat batas -> Sisa anggaran atau peringatan mendekati batas.
3. Atur batas -> Tersimpan.

### Edge Cases
- Biaya tidak tercatat untuk pemanggilan gagal: apakah angka tetap bisa dipercaya?
- Batas tercapai: semua fitur AI harus memberi pesan anggaran yang sama, bukan galat berbeda-beda.

## STORY-005: Mencadangkan semua data

**Type**: short
**Topic**: Pengaturan dan data
**Persona**: Slem, akan membersihkan peramban.
**Goal**: Punya berkas cadangan yang bisa dipulihkan.
**Preconditions**: Ada data di localStorage.
**Ideal path**: 2 langkah — buka pengaturan, unduh cadangan.
**Alternate paths**: Ekspor CSV/JSON per kategori.

### Steps
1. Buka `/pengaturan` -> Bagian cadangan dan ekspor.
2. Ketuk buat cadangan -> Berkas terunduh, tanggal cadangan terakhir tercatat.
3. Lihat Dashboard -> Pengingat cadangan berubah status.

### Edge Cases
- Cadangan besar: waktu dan ukuran berkas.
- Tidak ada data: apakah tetap membuat berkas kosong?
- Memulihkan cadangan: tidak ada jalur impor cadangan di UI? (perlu dicek)

## STORY-006: Menghapus data per kategori

**Type**: medium
**Topic**: Pengaturan dan data
**Persona**: Slem, ingin memulai bersih untuk produk lama.
**Goal**: Menghapus satu kategori tanpa menyentuh yang lain.
**Preconditions**: Ada data di beberapa kategori.
**Ideal path**: 4 langkah — buka hapus data, pilih kategori, konfirmasi, lihat hasil.
**Alternate paths**: Menghapus satu per satu di halaman masing-masing.

### Steps
1. Buka `/pengaturan` bagian hapus data -> Daftar kategori dengan jumlah item.
2. Pilih "Konten" -> Peringatan menyebut akibat dan jumlah.
3. Konfirmasi -> Kategori kosong, kategori lain utuh.
4. Buka `/antrian` -> Kosong sesuai harapan.

### Edge Cases
- Menghapus konten yang punya jadwal aktif: jadwal ikut terhapus atau menggantung?
- Data di Supabase tetap ada setelah hapus lokal: pengguna bisa kaget konten "muncul lagi".
- Salah pilih kategori: apakah ada cara membatalkan?
