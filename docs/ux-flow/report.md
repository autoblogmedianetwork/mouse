# UX Flow Critique — Heaviliate (2026-02-14)

## Run Summary

| Metric | Value |
|--------|-------|
| Journeys critiqued | 8 |
| Evidence source | kode + katalog (live pass tertunda: semua halaman dipagari ke `/masuk`; magic link butuh email yang tak bisa diotomasi; tidak ada akun uji diberikan) |
| Verdicts | 1 minimal, 5 acceptable, 2 convoluted |

Batas kejujuran: tanpa layar, temuan dihitung dari kode dan katalog; butir
yang butuh klik nyata ditandai `suspected` di berkas per alur. Kata sandi
diberikan belakangan → butir `suspected` bisa dinaikkan ke `measured`.

## Friction Scorecard

| Journey | Steps (actual/ideal) | Needless decisions | Re-entry | Dead ends | Verdict |
|---------|----------------------|--------------------|----------|-----------|---------|
| 006 Orientasi pertama | 5/3 | 0 (bagus: penanda otomatis) | — | 0 | acceptable |
| 016 Tambah produk | 3/3 (tapi 8 field) | 8 field terlihat | komisi di tempat lain | 0 | acceptable |
| 015 Pilih produk | 3/3 kanonik; ~6 jalur nyata | tab kosong tanpa pilihan | data draf tak terbaca video | pemilih video kosong | **convoluted** |
| 022 Buat posting 4 tahap | 4 tahap = ideal | 3 cara isi 1 field | — | pesan galat pasca-klik | acceptable |
| 045 Naskah video | 5/4 (wizard); 2/4 (jalur cepat) | 3 panel tumpuk, 1 tujuan | — | rujukan antar-komponen | **convoluted** |
| 030 Jadwalkan | 3/3 | 1 + 1 opsional (disembunyikan benar) | 0 | 0 | **minimal** |
| 034 Siap salin | 2/2 | 3 tombol salin setara | 0 | 0 | acceptable |
| 051 Provider AI | 4/4 | 4 field teknis, tanpa preset | 0 | suspected | acceptable |

## Redundancy Map (ringkas; detail di redundancy.md)

- 8 jalur ganda → 3 layak disatukan, 5 cukup dideklarasikan kanonik
- 4 pengulangan informasi → pilih permukaan kanonik per fakta
- 5 fitur tumpang tindih → 2 gabung (penilai teks; 4 alat perbaikan Lab), 3 bedakan
- 4 temuan IA → menu 15 item, penamaan menu≠rute≠konsep, nomor cerita UX tak konsisten

## Simplification Proposals (ranked by impact × frekuensi)

### 1. Satu sumber "produk aktif" (STORY-015)
- **Now**: produk hidup di 3 tempat yang tidak sinkron; pemilih video hanya
  baca katalog → keluhan nyata "sudah isi di Buat posting, kok kosong".
- **Proposed**: semua pemilih membaca dua rak (draf + katalog); produk draf
  selalu pilihan pertama; katalog kosong → otomatis mode manual.
- **Saves**: ~3 langkah dan satu kebingungan besar per sesi; menyentuh 3 alur.
- **Effort**: S (satu fungsi pembaca dua rak + penggantian panggilan).
- **Evidence**: journeys/015.md; `pisah-alat-video.tsx:78`,
  `form-produk-manual.tsx:51,305`.

### 2. Satu panel prompt video (STORY-045)
- **Now**: tiga pembuat prompt bertumpuk di `/video` (1.604 baris); arah jalur
  hanya di komentar kode.
- **Proposed**: `PisahAlatVideo` kanonik; jalur lengkap (referensi + validasi
  JSON) terlipat di balik satu tautan; `AlurVideo` keluar dari halaman.
- **Saves**: 2 keputusan palsu + ±1.280 baris permukaan per kunjungan.
- **Effort**: M (penataan ulang halaman, tanpa logika baru).
- **Evidence**: journeys/045.md; `app/(dashboard)/video/page.tsx`.

### 3. Preset provider AI (STORY-051)
- **Now**: 4 field wajib teknis (baseUrl, model bebas) — penghalang pemula
  sebelum konten pertama.
- **Proposed**: chip preset (DeepSeek/OpenAI/Gemini/OpenRouter) mengisi
  baseUrl+model+nama; kunci + uji saja; kolom bebas di balik "lanjutan".
- **Saves**: 3 keputusan teknis per setup; memperpendek jalur ke konten
  pertama.
- **Effort**: S (satu komponen, tanpa backend).
- **Evidence**: journeys/051.md; `ai-provider-manager.tsx:44`.

### 4. Gabung analisis+ide jadi satu aksi AI (STORY-022)
- **Now**: dua aksi AI berturut-turut untuk mengisi satu field ringkasan.
- **Proposed**: satu tombol "beri sudut + ringkasan"; mode manual tetap ada,
  terlipat.
- **Saves**: 1 tunggu AI + 1 keputusan per draft.
- **Effort**: M (menyentuh prompt dan state tahap 2).
- **Evidence**: journeys/022.md; `tahap-analisis-ide.tsx`.

### 5. Bobot tombol salin (STORY-034)
- **Now**: 3 tombol salin setara per kartu.
- **Proposed**: satu primer "Salin", CTA/balasan jadi sekunder.
- **Saves**: 2 keputusan per kartu pada layar yang dipakai tiap pagi.
- **Effort**: S.
- **Evidence**: journeys/034.md; `siap-copas.tsx:81-130`.

### 6. Rapikan orientasi dashboard (STORY-006)
- **Now**: alur dinyatakan 3× di satu layar; PintasanIklan tampil saat kosong;
  header bilang 3 langkah, bilah bilang 4.
- **Proposed**: satu pernyataan alur (BilahAlur); PintasanIklan tunda sampai
  ada ≥1 konten.
- **Saves**: 2 elemen pesaing di layar pertama.
- **Effort**: S.
- **Evidence**: journeys/006.md; `app/(dashboard)/page.tsx:20-33`.

### 7. Satukan penilai teks (redundansi)
- **Now**: uji psikologi (posting) vs uji konten/bedah (Lab) — mesin sama.
- **Proposed**: satu panel di editor; Lab menautkannya.
- **Saves**: satu permukaan; menutup kebocoran "dinilai di satu tempat saja".
- **Effort**: M.
- **Evidence**: redundancy.md; katalog Redundancy Candidates.

### 8. Satukan penamaan (IA)
- **Now**: "Produksi Konten"=/batch, "Arsip Terbit"=/riwayat, tahap 1
  "Penawaran"=produk; nomor cerita UX ganda.
- **Proposed**: satu konsep satu nama di menu, rute, label tahap, dan katalog
  cerita.
- **Saves**: kebingungan lintas dokumen dan lintas menu.
- **Effort**: S per penamaan, tersebar.
- **Evidence**: redundancy.md (H1-H3); journeys/006.md catatan ID.

## Already Minimal

- **STORY-030 Jadwalkan kirim** — 3/3 langkah, keputusan di-tempatkan benar,
  konfirmasi proporsional. Lewati pada re-run.
- Jalur katalog→produksi (`?prefill=`) di STORY-015 — kanonik dan bersih;
  yang bermasalah jalur lain.

## Relasi dengan diskusi pemilik

Dua keluhan pemilik terjawab oleh data kritik ini, bukan opini:

1. **"Terlalu panjang"** — empat tahap posting sebenarnya = ideal
   (journeys/022: acceptable). Yang terasa panjang adalah re-entry produk
   (015), penumpukan panel video (045), dan alat yang menuntut keputusan
   teknis (051). Perbaikan 1-3 di atas menyasar itu semua tanpa membongkar
   alur.
2. **"Video harus menyatu"** — jalurnya sudah ada dan malah lebih pendek dari
   ideal (2 langkah); yang salah adalah penempatannya (bertumpuk, bukan
   terintegrasi). Proposal 2 menyatukannya tanpa alur baru.
