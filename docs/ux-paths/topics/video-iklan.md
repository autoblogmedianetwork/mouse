# Topic: Video dan iklan

## STORY-001: Menyusun naskah video YouTube Create

**Type**: medium
**Topic**: Video dan iklan
**Persona**: Slem, ingin video 30 detik dari HP tanpa bayar AI.
**Goal**: Mendapat naskah per adegan yang tinggal direkam.
**Preconditions**: Ada produk di katalog.
**Ideal path**: 4 langkah — pilih produk, isi referensi, dapatkan prompt, tempel JSON balik.
**Alternate paths**: `/video` juga memuat storyboard Flow dan bahan slideshow.

### Steps
1. Buka `/video` -> Panel naskah YouTube Create.
2. Pilih produk dan isi referensi (wajah, produk) -> Tombol buat prompt aktif.
3. Salin prompt, tempel ke ChatGPT -> Mendapat JSON.
4. Tempel JSON kembali -> Validasi menerima atau menolak dengan alasan.
5. Lihat hasil -> Tabel adegan dengan sumber "rekam" atau "ai", plus prompt_ai dan negatif untuk adegan AI.

### Variations
- JSON tidak valid: pesan menjelaskan bagian mana yang salah.
- Adegan AI mengklaim pengalaman pribadi: ditolak sesuai aturan kejujuran.

### Edge Cases
- Tanpa referensi wajah: AI tidak boleh menampilkan orang — apakah dijelaskan ke pengguna?
- Adegan pertama bukan rekaman sendiri: harus ditolak.
- Tidak ada provider AI sama sekali: alur ini tetap jalan (tanpa biaya), penting agar tidak bingung.

## STORY-002: Membaca spesifikasi teknis video

**Type**: short
**Topic**: Video dan iklan
**Persona**: Slem, akan merender di YouTube Create.
**Goal**: Tidak salah setel resolusi, durasi, atau area aman.
**Preconditions**: Sudah punya naskah.
**Ideal path**: 1 langkah — baca tabel spesifikasi.
**Alternate paths**: `docs/panduan-video-ytcreate.md` memuat hal yang sama di luar aplikasi.

### Steps
1. Di panel naskah, lihat tabel spesifikasi -> 1080×1920, 30fps, 25-55 detik.
2. Baca area aman -> 150px atas, 380px bawah.
3. Periksa daftar langkah -> Urutan pengerjaan di YouTube Create.

### Edge Cases
- Video lebih pendek dari 25 detik: peringatan atau tidak sama sekali.
- Pengguna memotong teks di area aman bawah: tidak terdeteksi.

## STORY-003: Mengatur anggaran iklan dengan kalkulator

**Type**: medium
**Topic**: Video dan iklan
**Persona**: Slem, mempertimbangkan iklan berbayar pertama.
**Goal**: Tahu berapa budget harian agar tidak rugi.
**Preconditions**: Ada produk dengan komisi.
**Ideal path**: 3 langkah — isi angka, lihat titik balik modal, putuskan.
**Alternate paths**: Kalkulator Cuan di `/analitik` menghitung dari sisi komisi.

### Steps
1. Buka `/lab` bagian Lab Iklan -> Kalkulator balik modal.
2. Isi harga produk, komisi, anggaran harian -> Hasil dihitung otomatis (tanpa tombol hitung).
3. Baca titik balik modal -> Jumlah pesanan minimum per hari agar tidak rugi.
4. Ubah anggaran -> Hasil ikut berubah.

### Edge Cases
- Angka mustahil (komisi > harga): harus ditolak dengan pesan.
- Hasil menyatakan "rugi permanen": apakah disampaikan jelas tanpa menakut-nakuti?

## STORY-004: Membuat draf iklan Meta dari produk

**Type**: medium
**Topic**: Video dan iklan
**Persona**: Slem, ingin memasang iklan manual di Meta Ads Manager.
**Goal**: Draf teks iklan yang patuh aturan, tanpa klikbayar apa pun.
**Preconditions**: Provider AI aktif, produk lengkap.
**Ideal path**: 4 langkah — pilih produk, generate draf, periksa kepatuhan, salin.
**Alternate paths**: none found

### Steps
1. Di Lab Iklan, pilih produk -> Formulir ringkas terisi.
2. Ketuk buat draf iklan -> Hasil berisi judul, teks utama, deskripsi.
3. Periksa penanda kepatuhan -> Kata kunci terlarang dan klaim berlebihan ditandai.
4. Salin -> Tinggal ditempel di Meta Ads Manager (tidak ada peluncuran otomatis).

### Variations
- Provider AI mati: pesan jelas, bukan tombol mati.

### Edge Cases
- Draf menyertakan kata "Shopee" di bagian kata kunci: harus ditandai (dilarang untuk iklan pencarian).
- Pengguna mengira aplikasi bisa meluncurkan iklan: harus ada kalimat tegas bahwa ini manual.
- `#publi` hilang dari draf: periksa kepatuhan harus menandainya.

## STORY-005: Membuat landing page lalu mengunduhnya

**Type**: medium
**Topic**: Video dan iklan
**Persona**: Slem, butuh halaman tujuan untuk iklan.
**Goal**: Halaman HTML mandiri yang bisa diunggah sendiri.
**Preconditions**: Ada produk dan draf iklan.
**Ideal path**: 4 langkah — isi slug dan isi halaman, lihat pratinjau, unduh.
**Alternate paths**: `/link` punya halaman bio terpisah untuk bio profil.

### Steps
1. Di Lab Iklan, buka pembuat landing page -> Kolom slug dan isi.
2. Isi slug `promo-rak-dapur` -> Pratinjau memperbarui.
3. Ubah slug ke slug yang sudah ada -> Muncul konfirmasi penimpaan.
4. Unduh HTML -> Berkas tersimpan (di server read-only, berkas dikembalikan untuk diunduh).

### Variations
- Slug dengan spasi/huruf besar: dinormalkan.

### Edge Cases
- Slug kosong: harus menolak dengan pesan.
- Halaman tanpa `#publi`: ditandai oleh pemeriksa.
- Pengguna mengira halaman langsung online: UI harus menyebut ini unduhan, bukan penerbitan.

## STORY-006: Mencari bagian tertentu di Lab yang panjang

**Type**: short
**Topic**: Video dan iklan
**Persona**: Slem, hanya butuh satu alat dari 19 bagian.
**Goal**: Sampai ke alat itu tanpa menggulir 19 panel.
**Ideal path**: 2 langkah — buka daftar isi, ketuk bagian.
**Preconditions**: Sudah masuk.
**Alternate paths**: Pencarian global `/cari` tidak mencari nama bagian Lab.

### Steps
1. Buka `/lab` -> Daftar isi (anchor) di atas halaman.
2. Ketuk nama bagian, mis. "Bedah postingan" -> Melompat ke bagian itu.
3. Kembali ke daftar isi -> Tidak perlu menggulir balik manual.

### Edge Cases
- Daftar isi 19 baris di HP: memakan satu layar penuh sebelum konten.
- Melompat ke bagian lalu menyegarkan halaman: posisi kembali ke atas.
