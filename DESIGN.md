---
name: Heaviliate
description: Dashboard pribadi untuk menulis konten affiliate Shopee di Threads.
colors:
  paper: "#fafaf9"
  ink: "#1c1917"
  surface: "#ffffff"
  line: "#d6d3d1"
  signal: "#ea580c"
  signal-deep: "#c2410c"
  signal-ink: "#ffffff"
  quiet: "#f5f5f4"
  quiet-ink: "#57534e"
  status-draft: "#78716c"
  status-ready: "#16a34a"
  status-scheduled: "#2563eb"
  status-sent: "#15803d"
  status-failed: "#dc2626"
  caution: "#b45309"
typography:
  hero:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.125rem"
    lineHeight: "2.25rem"
    fontWeight: 600
  judul:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    lineHeight: "1.75rem"
    fontWeight: 600
  isi:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: "1.5rem"
    fontWeight: 400
  badan:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: "1.375rem"
    fontWeight: 400
  meta:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    lineHeight: "1.125rem"
    fontWeight: 400
  mikro:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    lineHeight: "1rem"
    fontWeight: 400
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    lineHeight: "1.125rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  chrome: "0px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
components:
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chrome}"
    padding: "16px 24px"
  card-accent:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chrome}"
    padding: "16px 24px"
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.badan}"
    rounded: "{rounded.chrome}"
    padding: "0 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.signal-deep}"
    textColor: "{colors.signal-ink}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.chrome}"
    padding: "6px 12px"
    height: "32px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.badan}"
    rounded: "{rounded.chrome}"
    padding: "8px 12px"
  label-mono:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.label}"
  nav-item-active:
    backgroundColor: "{colors.quiet}"
    textColor: "{colors.ink}"
    typography: "{typography.badan}"
    padding: "8px 12px"
---

# Design System: Heaviliate

## Overview

**Creative North Star: "Swiss Industrial Print"** — arketipe dokumen kerja: grid
tegas, garis hitam, label mesin, nol dekorasi. Dipilih di ADR 0009 saat halaman
masuk dirancang dan berlaku untuk seluruh aplikasi, bukan satu halaman.

Aplikasi ini adalah **alat**, bukan presentasi. Ia dipakai sambil lalu di sela
pekerjaan, sering dari HP, kadang tanpa sinyal. Karena itu tata letaknya
mengutamakan pemindaian cepat: setiap blok punya bingkai, setiap label punya
tempat tetap, dan tidak ada elemen yang melayang. Permukaan datar; kedalaman
dibuat oleh garis dan bidang bernada, bukan bayangan.

Identitasnya lahir dari isi, bukan ornamen: label monospace huruf kapital adalah
suara mesin yang mengingatkan bahwa ini dokumen kerja, sementara aksen oranye
panas dipakai amat jarang — hanya untuk tindakan yang benar-benar mengubah
keadaan.

**Key characteristics:**

- Sudut 90 derajat di seluruh permukaan; tidak ada `rounded-*` di chrome
- Tanpa bayangan sama sekali; kedalaman dari garis 2px dan bidang bernada
- Skala teks kecil dan rapat: badan 14px, meta 12px, mikro 11px
- Dua nilai tracking saja: metadata 0.08em, badge 0.06em
- Oranye sebagai sinyal, bukan hiasan

## Colors

Palet dua nada: kertas hangat dan tinta hitam, dengan satu sinyal oranye.

### Primary

- **Oranye Sinyal** (#ea580c): satu-satunya warna aksi hidup. Tombol primer,
  batas kartu penekanan, cincin fokus, tautan aktif. Merah-oranye yang hangat,
  bukan merah bahaya.
- **Oranye Pekat** (#c2410c): keadaan hover dan aktif dari Oranye Sinyal.

### Neutral

- **Kertas Hangat** (#fafaf9): latar halaman. Sedikit di bawah putih supaya
  kartu putih punya tepi.
- **Tinta** (#1c1917): seluruh teks utama dan garis kartu (2px).
- **Putih Permukaan** (#ffffff): latar kartu dan kolom isian.
- **Garis Abu** (#d6d3d1): pemisah 1px di dalam kartu, garis tabel.
- **Bidang Tenang** (#f5f5f4): latar pratinjau, blok kode, butir menu aktif.
- **Tinta Tenang** (#57534e): teks penjelas, label kolom, keterangan.

### Named Rules

**The One Signal Rule.** Oranye hanya untuk hal yang mengubah keadaan: tombol
primer, fokus, batas panel yang perlu dibaca lebih dulu. Tidak untuk ikon,
judul, garis biasa, atau hiasan. Kelangkaannya yang membuatnya terbaca.

**The Status Is Not Decoration Rule.** Merah, hijau, biru, dan kuning hanya
berarti status. Merah untuk gagal, bukan untuk mengingatkan; kuning untuk
peringatan yang tidak menghalangi, bukan untuk kegagalan.

## Typography

**Display Font:** Inter (dengan ui-sans-serif, system-ui)
**Body Font:** Inter (sama; satu keluarga untuk seluruh teks berjalan)
**Label/Mono Font:** IBM Plex Mono (dengan ui-monospace)

**Character:** Satu keluarga sans untuk semua yang dibaca, satu mono untuk semua
yang dipindai. Pemisahan itu yang membuat antarmuka terasa seperti dokumen kerja:
kalimat pakai Inter, label dan angka pakai Plex Mono.

### Hierarchy

- **Hero** (600, 34px/36px): judul halaman masuk dan angka besar yang berdiri sendiri.
- **Judul** (600, 22px/28px): judul blok besar, nama halaman di dalam konten.
- **Isi** (400, 16px/24px): judul kartu, ayat hasil AI, teks yang dibaca berurutan.
- **Badan** (400, 14px/22px): teks utama antarmuka. Default untuk hampir semua isi.
- **Meta** (400, 12px/18px): keterangan, stempel waktu, teks bantu.
- **Mikro** (400, 11px/16px): hanya untuk angka tabular di tabel rapat.
- **Label** (500 mono, 12px, tracking 0.08em, KAPITAL): label kolom, kelompok
  menu, penanda bagian. Selalu huruf kapital, selalu mono.

### Named Rules

**The Two Trackings Rule.** Hanya ada dua nilai tracking: 0.08em untuk metadata
dan 0.06em untuk badge. Tidak ada tracking lain, tidak ada `tracking-wide`
spontan.

**The Capitals Belong to Machines Rule.** Huruf kapital hanya untuk label mono
(kolom, kelompok menu, penanda). Judul dan teks berjalan memakai huruf biasa —
kalimat kapital terbaca seperti teriakan, bukan seperti dokumen.

## Layout

Bingkai aplikasi: sidebar kiri, bilah atas, isi di tengah dengan lebar maksimum
sekitar 5xl untuk halaman alat dan lebih lebar untuk tabel. Isi memakai jarak
vertikal 24px antar blok (`space-y-6`) dan 16px di dalam blok.
Kartu memakai padding 16px di layar sempit dan 24px mulai `sm`.

Grid mengikuti isi, bukan simetri: formulir dua-tiga kolom pada `sm`, hasil
kalkulasi tiga kolom pada `sm`, pratinjau berdampingan pada `lg`. Semua tabel
lebar berubah menjadi tumpukan kartu di bawah `sm` (`TabelResponsif`).

Target sentuh minimal 44px di layar sentuh, 36px di desktop. Kolom isian naik ke
16px pada perangkat sentuh agar Safari iOS tidak memperbesar halaman sendiri.

## Elevation & Depth

**Tidak ada bayangan.** Kedalaman dibuat tiga cara: garis 2px tinta pada kartu,
pemisah 1px abu di dalam kartu, dan bidang bernada (`quiet`) untuk pratinjau,
blok kode, serta butir menu aktif. Tidak ada `box-shadow` di mana pun; kalau
sebuah elemen terasa "melayang", itu kesalahan, bukan pilihan.

**The Two Line Weights Rule.** 2px untuk bingkai blok, 1px untuk pemisah di
dalamnya. Tidak ada 3px, tidak ada garis putus-putus dekoratif.

## Shapes

Sudut 90 derajat tanpa kecuali. Kontrol form mengikuti preflight Tailwind
(`border-radius: 0`), jadi tidak ada kelas `rounded-*` yang perlu ditambahkan —
dan tidak boleh ada.

Pengecualian yang sah dan disengaja: avatar bulat dan pratinjau Threads, karena
keduanya meniru produk lain, bukan bagian dari chrome Heaviliate.

Ikon garis, tebal 1.5–2px, tanpa isian. Tidak ada gradien, tidak ada glow.

## Components

**Kartu (`.card` / `Card`).** Bingkai 2px tinta, latar putih, tanpa sudut, padding
16→24px. Varian `nada="aksen"` memakai bingkai oranye dan latar oranye 5% untuk
satu panggilan tindakan per halaman. Kartu tidak pernah bersarang lebih dari satu
tingkat.

**Tombol primer.** Latar Oranye Sinyal, teks putih, tinggi 36px (44px di layar
sentuh), padding 16px, teks badan 14px medium. Satu tujuan per layar; kalau ada
dua, yang kedua tidak boleh oranye.

**Tombol hantu.** Bingkai 1px abu, latar putih, teks meta 12px, tinggi 32px.
Untuk tindakan sekunder dan salin.

**Kolom isian.** Bingkai 1px abu, latar putih, teks badan, tanpa sudut. Fokus:
garis oranye, bukan cincin bayangan. Label di atas, selalu terlihat, tidak pernah
placeholder-sebagai-label.

**Chip pilihan.** Bingkai 1px; terpilih berarti bingkai oranye dengan latar
oranye 10%. Dipakai untuk tag, filter, dan preset gaya.

**Label mono.** Huruf kapital, tracking 0.08em, warna tinta tenang. Selalu di
atas nilai yang dijelaskannya, tidak pernah di samping dalam baris yang sama.

**Pesan status.** Satu baris teks, warnanya sesuai token status. Tidak memakai
ikon jam atau tanda seru dekoratif; kalimatnya yang menyatakan status.

## Do's and Don'ts

**Do**

- Pakai token: `text-isi`, `text-badan`, `text-meta`, `text-mikro`,
  `tracking-meta`, `tracking-badge`, `border-surface-border`, `bg-surface`
- Bingkai kartu 2px tinta; pemisah di dalam 1px abu
- Satu aksi oranye per layar
- Label mono kapital untuk semua metadata
- Angka tabular (`tabular-nums`) di tabel dan hasil hitungan
- Biarkan mockup produk lain (Threads) tetap bulat — itu tiruan, bukan chrome

**Don't**

- Jangan memakai `rounded-*` di chrome
- Jangan memakai `box-shadow` dalam bentuk apa pun
- Jangan memakai emoji di judul bagian (penjaga: `lib/ui/judul-tanpa-emoji.test.ts`)
- Jangan memakai palet Tailwind mentah (`text-green-600`, `bg-red-500`); pakai
  `text-status-ready`, `text-status-failed`, `text-warning`
- Jangan memakai kelas `destructive` — token itu tidak pernah ada di
  `globals.css`, jadi kelasnya tidak menghasilkan CSS apa pun
- Jangan memakai merah untuk informasi atau pengingat; merah berarti gagal
- Jangan memakai `tracking-*` di luar dua nilai yang ditetapkan
- Jangan menulis judul dengan Huruf Kapital Di Setiap Kata
- Jangan memakai placeholder sebagai pengganti label
