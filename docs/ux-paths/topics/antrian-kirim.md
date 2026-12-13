# Topic: Antrian dan pengiriman

## STORY-001: Meninjau konten draft di antrian

**Type**: short
**Topic**: Antrian dan pengiriman
**Persona**: Slem, punya 4 konten hasil generate pagi ini.
**Goal**: Memutuskan mana yang layak terbit.
**Preconditions**: Ada konten berstatus draft.
**Ideal path**: 2 langkah — buka antrian, baca kartu, ubah status.
**Alternate paths**: `/siap-copas` menampilkan konten yang sudah siap; `/riwayat` yang sudah terbit.

### Steps
1. Buka `/antrian` -> Kartu konten dengan status dan aksi per kartu.
2. Baca satu kartu -> Teks dan produk terlihat tanpa membuka halaman lain.
3. Ubah status -> Kartu berpindah kelompok status.

### Variations
- Filter per status: daftar menyempit.
- Antrian kosong: keadaan kosong mengarah ke Buat Posting.

### Edge Cases
- Banyak kartu panjang: tinggi halaman dan waktu gulir di HP.
- Status tidak sinkron dengan Supabase: dua sumber kebenaran.

## STORY-002: Melewati checklist gate sebelum menandai siap

**Type**: medium
**Topic**: Antrian dan pengiriman
**Persona**: Slem, pernah posting tanpa `#publi` dan kena tegur.
**Goal**: Tidak bisa menandai siap sebelum butir wajib dicentang.
**Preconditions**: Ada konten draft dengan tautan.
**Ideal path**: 2 langkah — centang semua butir, tombol siap aktif.
**Alternate paths**: periksa kepatuhan di `/posting/baru` menilai hal serupa secara otomatis.

### Steps
1. Buka kartu konten -> Checklist gate tampil dengan butir-butir.
2. Coba tandai "siap" sebelum mencentang -> Ditolak dengan alasan butir mana yang kurang.
3. Centang semua butir -> Tombol siap aktif.
4. Tandai siap -> Konten pindah ke kelompok siap.

### Variations
- Butir yang tidak relevan (mis. konten tanpa tautan): apakah tetap wajib?

### Edge Cases
- Centang semua lalu batalkan satu: status kembali terkunci?
- Checklist hilang setelah muat ulang: apakah tersimpan per konten?

## STORY-003: Menjadwalkan kirim ke Threads

**Type**: medium
**Topic**: Antrian dan pengiriman
**Persona**: Slem, ingin posting besok pagi tanpa membuka HP.
**Goal**: Konten terkirim otomatis pada waktu yang dipilih.
**Preconditions**: Akun Threads terhubung, konten berstatus siap.
**Ideal path**: 3 langkah — buka dialog jadwal, pilih waktu, simpan.
**Alternate paths**: none found

### Steps
1. Pada kartu siap, ketuk aksi jadwalkan -> Dialog jadwal terbuka.
2. Pilih tanggal dan jam -> Ringkasan waktu tampil dalam bahasa manusia.
3. Simpan -> Kartu menampilkan status terjadwal dan waktunya.
4. Buka `/siap-copas` -> Konten muncul di kelompok "Terjadwal hari ini" atau "Cadangan tanpa jadwal".

### Variations
- Akun Threads belum terhubung: aksi harus mengarah ke `/akun`, bukan gagal diam.

### Edge Cases
- Memilih waktu yang sudah lewat: ditolak dengan pesan.
- Menjadwalkan konten yang sama dua kali: harus menolak atau menimpa dengan konfirmasi.
- Zona waktu berbeda dari server: waktu yang tampil harus waktu lokal pengguna.

## STORY-004: Menghubungkan akun Threads lewat OAuth

**Type**: medium
**Topic**: Antrian dan pengiriman
**Persona**: Slem, ingin mengaktifkan kirim otomatis.
**Goal**: Akun Threads tersambung dan statusnya terlihat.
**Preconditions**: Env Threads terisi di Vercel.
**Ideal path**: 4 langkah — buka akun, hubungkan, setujui di Threads, kembali.
**Alternate paths**: none found

### Steps
1. Buka `/akun` -> Panel "Kirim otomatis ke Threads (Fase 7)".
2. Ketuk hubungkan -> Pindah ke halaman izin Threads.
3. Setujui -> Kembali ke callback aplikasi.
4. Lihat status -> Nama akun dan masa berlaku tampil.

### Variations
- Env belum diisi: panel menampilkan petunjuk env (`THREADS_APP_ID`, `THREADS_APP_SECRET`, `CRON_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`) alih-alih tombol mati.
- Redirect URI salah: pesan galat dari Threads harus diterjemahkan.

### Edge Cases
- Token kedaluwarsa: status harus menandai dan menawarkan hubungkan ulang.
- Membatalkan di halaman Threads: kembali ke aplikasi tanpa status yang membingungkan.

## STORY-005: Kirim otomatis saat aplikasi dibuka

**Type**: short
**Topic**: Antrian dan pengiriman
**Persona**: Slem, membuka aplikasi pagi hari.
**Goal**: Posting yang jatuh tempo langsung terkirim.
**Preconditions**: Ada jadwal yang waktunya sudah lewat.
**Ideal path**: 0 langkah tambahan — terjadi sendiri.
**Alternate paths**: Tombol "Proses sekarang" pada `/antrian` atau `/siap-copas`.

### Steps
1. Buka aplikasi -> Pengirim tertunda berjalan diam-diam (dibatasi 5 menit sekali).
2. Periksa kartu -> Status berubah menjadi terkirim dengan waktu.
3. Buka `/arsip` -> Konten tercatat dengan status akhir.

### Variations
- Beberapa jadwal jatuh tempo sekaligus: dikirim berurutan, bukan serentak.

### Edge Cases
- Gagal kirim (token habis, jaringan): status harus "gagal" dengan alasan, bukan tetap "terjadwal".
- Throttle 5 menit membuat pengguna mengira macet: apakah ada umpan balik?

## STORY-006: Membatalkan semua jadwal dan memutus akun

**Type**: short
**Topic**: Antrian dan pengiriman
**Persona**: Slem, akan mengubah strategi dan tidak ingin posting lama keluar.
**Goal**: Menghentikan semua pengiriman otomatis.
**Preconditions**: Ada beberapa jadwal aktif.
**Ideal path**: 3 langkah — buka pengaturan akun, batalkan semua, konfirmasi.
**Alternate paths**: Membatalkan per kartu di `/antrian`.

### Steps
1. Buka `/akun` -> Aksi "Batalkan semua jadwal" dan "Putuskan".
2. Ketuk batalkan semua -> Konfirmasi menyebut jumlah jadwal yang dibatalkan.
3. Konfirmasi -> Semua kartu kembali ke status siap tanpa jadwal.
4. Putuskan akun -> Status kembali "belum terhubung".

### Edge Cases
- Membatalkan saat ada pengiriman berjalan: tidak boleh meninggalkan status separuh.
- Memutus akun dengan jadwal aktif: apakah jadwal ikut dibatalkan?
- Konfirmasi tanpa jumlah: pengguna tidak tahu apa yang dipertaruhkan.
