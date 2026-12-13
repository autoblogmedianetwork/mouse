# Topic: Masuk dan sesi

## STORY-001: Tamu membuka tautan Antrian dari catatan lama

**Type**: short
**Topic**: Masuk dan sesi
**Persona**: Slem, pemilik akun, membuka tautan `/antrian` yang ia simpan di catatan HP.
**Goal**: Melihat antrian konten, bukan halaman kosong.
**Preconditions**: Belum masuk di perangkat ini.
**Ideal path**: 5 langkah — masuk dulu, lalu halaman tujuan terbuka. Rute yang dilindungi tidak boleh menampilkan data apa pun sebelum sesi ada.
**Alternate paths**: none found

### Steps
1. Buka `/antrian` -> Dialihkan ke `/masuk`, bukan halaman antrian kosong.
2. Perhatikan apakah ada petunjuk bahwa ia harus masuk dulu -> Judul "MASUK" dan kalimat "Satu email, tanpa kata sandi…" terbaca.
3. Isi email -> Tombol "KIRIM TAUTAN LOGIN" aktif.
4. Kirim -> Muncul pesan bahwa tautan dikirim ke kotak masuk.
5. Buka tautan di email -> Kembali ke aplikasi dengan sesi aktif.

### Variations
- Membuka `/lab` atau `/analitik` langsung: perilaku pengalihan harus sama.
- Sudah punya sesi: rute terbuka tanpa pengalihan.

### Edge Cases
- Tautan kedaluwarsa: harus ada pesan, bukan halaman kosong.
- Email salah ketik: apakah pengguna tahu tautan dikirim ke alamat yang salah?
- Halaman tujuan semula (`/antrian`) hilang setelah masuk: pengguna mendarat di Dashboard.

## STORY-002: Masuk dengan tautan sekali pakai dari HP

**Type**: medium
**Topic**: Masuk dan sesi
**Persona**: Slem, di HP, sambil lalu.
**Goal**: Masuk tanpa mengingat kata sandi.
**Preconditions**: Punya akun Supabase terdaftar.
**Ideal path**: 4 langkah — email, kirim, buka surel, buka tautan.
**Alternate paths**: Jalur kata sandi di bar "MASUK DENGAN KATA SANDI (TANPA EMAIL)" pada halaman yang sama.

### Steps
1. Buka `/masuk` -> Formulir email tampil dengan label "< ALAMAT EMAIL >".
2. Ketik email -> Placeholder "NAMA@EMAIL.COM" tergantikan.
3. Ketuk "KIRIM TAUTAN LOGIN >>>" -> Status memuat lalu pesan terkirim.
4. Pindah ke aplikasi email, buka tautan -> Sesi dibuat, kembali ke aplikasi.
5. Periksa halaman pertama -> Dashboard dengan nama akun di sidebar.

### Variations
- Tautan dibuka di peramban berbeda (mis. dari Gmail ke Chrome): sesi bisa tidak terbawa.
- Membuka tautan dua kali: kedua kali harus memberi pesan jelas, bukan galat mentah.

### Edge Cases
- Email belum terdaftar: apakah sistem mengirim apa pun? Jangan bocorkan keberadaan akun.
- Tanpa sinyal saat menekan kirim: pesan galat harus menyebut koneksi, bukan "gagal".
- Ketuk kirim dua kali cepat: jangan kirim dua email.

## STORY-003: Masuk dengan kata sandi karena email telat

**Type**: short
**Topic**: Masuk dan sesi
**Persona**: Slem, buru-buru, email masuknya lama.
**Goal**: Masuk tanpa menunggu email.
**Preconditions**: Kata sandi sudah pernah diatur lewat `npm run akun:kata-sandi`.
**Ideal path**: 3 langkah — buka jalur kata sandi, isi, masuk.
**Alternate paths**: none found

### Steps
1. Buka `/masuk` -> Lihat bar "MASUK DENGAN KATA SANDI (TANPA EMAIL)".
2. Ketuk bar itu -> Formulir kata sandi terbuka.
3. Isi kata sandi, ketuk tombol masuk -> Sesi aktif, masuk ke Dashboard.

### Variations
- Kata sandi salah: pesan galat tampil di tempat, bukan halaman putih.
- Menekan Enter di kolom kata sandi: harus mengirim, bukan diam.

### Edge Cases
- Kata sandi benar tetapi sesi tidak terbentuk: pengguna terjebak di loop; perlu pesan.
- Lupa kata sandi: tidak ada jalur pemulihan di UI — apakah pengguna tahu harus lewat skrip?

## STORY-004: Keluar lalu masuk lagi di perangkat yang sama

**Type**: short
**Topic**: Masuk dan sesi
**Persona**: Slem, memakai laptop pinjaman.
**Goal**: Memastikan datanya tidak tertinggal di perangkat itu.
**Preconditions**: Sedang masuk.
**Ideal path**: 2 langkah — keluar, lalu halaman masuk tampil.
**Alternate paths**: none found

### Steps
1. Cari tombol keluar di sidebar -> Tombol keluar ditemukan.
2. Ketuk keluar -> Kembali ke `/masuk` dengan pesan "Anda sudah keluar."
3. Buka `/katalog` -> Dialihkan kembali ke `/masuk`.

### Variations
- Keluar dari halaman dalam (`/lab`): pengalihan tetap ke `/masuk`.

### Edge Cases
- Data localStorage tetap ada setelah keluar: pengguna berikutnya di perangkat yang sama bisa membacanya. Apakah ada peringatan?
- Keluar saat ada panggilan AI berjalan: tidak boleh meninggalkan status memuat selamanya.

## STORY-005: Sesi habis di tengah mengerjakan draft

**Type**: medium
**Topic**: Masuk dan sesi
**Persona**: Slem, sudah 40 menit mengisi tahap produk.
**Goal**: Tidak kehilangan draf saat sesi kedaluwarsa.
**Preconditions**: Draft tersimpan di localStorage, sesi Supabase kedaluwarsa.
**Ideal path**: 3 langkah — ketahuan lebih awal, masuk lagi, kembali ke draf.
**Alternate paths**: none found

### Steps
1. Lanjut ke tahap berikutnya di `/posting/baru` -> Panggilan ke server gagal karena sesi habis.
2. Amati pesan yang muncul -> Harus menyebut sesi habis, bukan "gagal".
3. Masuk kembali lewat `/masuk` -> Kembali ke aplikasi.
4. Buka `/posting/baru` lagi -> Draft yang tadi masih ada.

### Variations
- Sesi habis saat mengirim jadwal: apakah jadwal tercatat separuh?

### Edge Cases
- Pesan "Tidak bisa menghubungi server" padahal masalahnya sesi: pengguna akan menyalahkan koneksi.
- Draft hilang karena localStorage dibersihkan: apakah ada pengingat cadangan di Dashboard?
