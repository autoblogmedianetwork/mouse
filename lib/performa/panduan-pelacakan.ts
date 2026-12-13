/**
 * Panduan kode pelacak untuk semua sumber link afiliasi.
 *
 * Aturan produk: link afiliasi dari marketplace mana pun, dan dari jaringan
 * afiliasi (Involve Asia, Accesstrade, Impact, Awin, Admitad, Amazon
 * Associates) sama-sama boleh dipakai. Karena itu panduan "taruh kode di mana"
 * tidak boleh hanya berbicara soal Shopee.
 *
 * Batas kejujuran file ini: nama kolom penanda berbeda-beda antar program dan
 * bisa berubah. Yang ditulis di sini hanya yang aman disebut — "cari kolom
 * sub_id / aff_sub / campaign di dashboard-mu" — bukan angka atau nama menu
 * yang dikarang. Teks Shopee tetap diambil dari panduan-sub-id.ts, yang
 * bersumber dari pedoman resmi.
 */
import {
  deteksiLinkAfiliasi,
  type MarketplaceProduk,
} from "@/lib/affiliate/rules";
import { PANDUAN_SUB_ID } from "./panduan-sub-id";

export interface PanduanPelacakan {
  /** Nama sumber yang ditampilkan di UI. */
  label: string;
  /** Di mana kode ditempel. */
  tempat: string;
  /** Bentuk kolom penandanya. */
  format: string;
  /** Satu larangan yang paling mudah dilanggar tanpa sadar. */
  larangan: string;
}

/** Pengingat yang berlaku untuk semua sumber. */
export const CATATAN_PELACAKAN_UMUM = [
  "Satu kode per konten. Kalau dua konten memakai kode sama, laporan tidak bisa memisahkan hasilnya.",
  "Jangan memendekkan link dengan pemendek umum (bit.ly, s.id, cutt.ly). Link pendek resmi dari aplikasi marketplace atau jaringan sendiri tidak masalah.",
  "Jangan menambah atau mengubah parameter di link yang sudah jadi — validasi klik bisa gagal dan komisi hangus.",
] as const;

export const PANDUAN_PER_SUMBER: Record<MarketplaceProduk, PanduanPelacakan> = {
  shopee: {
    label: "Shopee",
    tempat: PANDUAN_SUB_ID.tempat,
    format: PANDUAN_SUB_ID.format,
    larangan: PANDUAN_SUB_ID.larangan,
  },
  tokopedia: {
    label: "Tokopedia",
    tempat:
      "Buat link di dashboard Tokopedia Affiliate, lalu isi kolom penanda saat membuat link — bukan di teks postingan.",
    format:
      "Nama kolomnya bisa berbeda antar program (sub_id atau campaign). Pakai kode yang sama pendeknya dengan kode at-xxxxxx.",
    larangan:
      "Jangan mengubah parameter di link yang sudah jadi. Link yang dimodifikasi bisa gagal diverifikasi dan komisi tidak tercatat.",
  },
  tiktok: {
    label: "TikTok Shop",
    tempat:
      "Tempel kode di kolom penanda saat membuat link di TikTok Shop Affiliate, bukan di caption video.",
    format:
      "Link yang dihasilkan TikTok Shop sudah membawa penandanya sendiri. Biarkan bentuk aslinya apa adanya.",
    larangan:
      "Jangan mengganti link TikTok Shop dengan tautan pemendek umum; pembeli harus mendarat di halaman resminya.",
  },
  lazada: {
    label: "Lazada",
    tempat: "Setel penanda di dashboard Lazada Affiliate ketika membuat link.",
    format:
      "Isi satu kode per konten. Laporan Lazada membaca penanda yang kamu setel di sana, bukan yang diketik di caption.",
    larangan:
      "Jangan memakai ulang link lama untuk konten baru — penandanya ikut terbawa dan hasil dua konten tercampur.",
  },
  blibli: {
    label: "Blibli",
    tempat:
      "Blibli Affiliate umumnya berjalan lewat jaringan (mis. Accesstrade atau Involve). Setel penanda di dashboard jaringan itu.",
    format:
      "Cari kolom bernama sub_id, aff_sub, atau campaign di dashboard jaringan. Satu kode per konten.",
    larangan:
      "Jangan menambah parameter sendiri ke link jaringan; validasi klik bisa gagal sebelum komisi tercatat.",
  },
  bukalapak: {
    label: "Bukalapak",
    tempat:
      "Bukalapak Affiliate juga sering lewat jaringan afiliasi. Setel penanda di dashboard jaringannya, bukan di teks.",
    format:
      "Nama kolomnya mengikuti jaringan yang dipakai (sub_id, aff_sub, atau campaign).",
    larangan:
      "Jangan menyalin link dari dashboard orang lain atau dari grup — penandanya bukan milikmu dan komisi tidak masuk.",
  },
  jaringan: {
    label: "Jaringan afiliasi",
    tempat:
      "Setel sub-id atau campaign di dashboard jaringan: Involve Asia, Accesstrade, Impact, Awin, Admitad, atau Amazon Associates.",
    format:
      "Setiap jaringan punya nama kolom sendiri — sub_id, aff_sub, atau campaign. Pakai satu kode per konten supaya laporan bisa dibaca.",
    larangan:
      "Jangan menambah parameter ke link jaringan yang dihasilkan. Link jaringan divalidasi apa adanya.",
  },
  lainnya: {
    label: "Sumber lain",
    tempat:
      "Kalau link bukan dari marketplace atau jaringan yang dikenal, atur pelacakan di dashboard program afiliasinya sendiri.",
    format: "Cari kolom bernama sub_id, aff_sub, atau campaign saat membuat link.",
    larangan:
      "Jangan memendekkan atau membungkus link-nya. Kalau programnya tidak menyediakan penanda, catat manual tanggal dan kontennya.",
  },
};

/** Urutan pilihan di UI: marketplace dulu, jaringan, lalu sumber lain. */
export const SUMBER_PELACAKAN: readonly MarketplaceProduk[] = [
  "shopee",
  "tokopedia",
  "tiktok",
  "lazada",
  "blibli",
  "bukalapak",
  "jaringan",
  "lainnya",
];

export function panduanPelacakanUntuk(
  jenis: MarketplaceProduk | null | undefined,
): PanduanPelacakan {
  if (!jenis) return PANDUAN_PER_SUMBER.lainnya;
  return PANDUAN_PER_SUMBER[jenis] ?? PANDUAN_PER_SUMBER.lainnya;
}

/** Panduan otomatis dari link yang ditempel; link kosong -> panduan umum. */
export function panduanPelacakanUntukLink(url: string | null | undefined): PanduanPelacakan {
  const detail = deteksiLinkAfiliasi(url);
  return panduanPelacakanUntuk(detail?.jenis ?? null);
}

/** Semua panduan, untuk ditampilkan berurutan tanpa duplikat label. */
export function semuaPanduanPelacakan(): PanduanPelacakan[] {
  return SUMBER_PELACAKAN.map((jenis) => PANDUAN_PER_SUMBER[jenis]);
}
