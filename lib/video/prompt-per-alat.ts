/**
 * Prompt video dipisah per alat — ChatGPT, Google Flow, YouTube Create.
 *
 * Kenapa dipisah: satu prompt gabungan memaksa kamu menebak bagian mana yang
 * untuk alat mana. Di sini setiap alat punya prompt sendiri dengan kolom
 * "tempel di mana" yang eksplisit, jadi tidak ada teks yang nyasar ke alat
 * yang salah.
 *
 * Sama seperti jalur video lain di aplikasi ini: tidak ada panggilan AI.
 * Fungsi di file ini murni (input → string), bisa diuji tanpa jaringan.
 */
import {
  BATAS_CAPTION_DETIK,
  buildNaskahYtCreatePrompt,
  DURASI_MAKS,
  DURASI_MIN,
} from "@/lib/ai/prompts/naskah-video-ytcreate.v2";
import { KUNCI_PRODUK, NEGATIVE_PROMPT } from "@/lib/video/prompt-flow";

export const ALAT_VIDEO = ["chatgpt", "flow", "ytcreate"] as const;

export type AlatVideo = (typeof ALAT_VIDEO)[number];

export const LABEL_ALAT: Record<AlatVideo, string> = {
  chatgpt: "ChatGPT",
  flow: "Google Flow",
  ytcreate: "YouTube Create",
};

export interface BahanAlatVideo {
  produk: string;
  harga?: string;
  masalah?: string;
  kelebihan?: string;
  gayaPersona?: string;
  durasiTarget?: number;
  adaFotoWajah?: boolean;
  jumlahFotoProduk?: number;
}

export interface PromptAlat {
  alat: AlatVideo;
  label: string;
  /** Satu baris: prompt ini untuk apa. */
  untuk: string;
  /** Satu baris: tempel di mana. */
  tempel: string;
  teks: string;
  /** Fakta dan pagar yang harus kamu tahu sebelum menempel. */
  catatan: string[];
}

export function alatValid(nilai: string): nilai is AlatVideo {
  return (ALAT_VIDEO as readonly string[]).includes(nilai);
}

/** Batasi durasi ke rentang yang benar-benar bisa diekspor YouTube Create. */
export function durasiAman(durasi?: number): number {
  const angka = Number.isFinite(durasi) ? Number(durasi) : 40;
  return Math.min(BATAS_CAPTION_DETIK, Math.max(DURASI_MIN, Math.round(angka)));
}

function barisProduk(bahan: BahanAlatVideo): string {
  return [
    `Produk: ${bahan.produk.trim() || "(belum diisi — sebutkan produknya dulu)"}`,
    `Harga: ${bahan.harga?.trim() || "(tidak disebutkan — jangan mengarang angka)"}`,
    `Masalah pembeli: ${bahan.masalah?.trim() || "(tentukan dari produk)"}`,
    `Kelebihan nyata: ${bahan.kelebihan?.trim() || "(hanya yang masuk akal dari nama produk)"}`,
  ].join("\n");
}

/**
 * Prompt 1 — ChatGPT. Menghasilkan naskah + JSON yang jadi bahan dua alat lain.
 */
export function susunPromptChatGpt(bahan: BahanAlatVideo): PromptAlat {
  const teks = buildNaskahYtCreatePrompt({
    produk: bahan.produk,
    harga: bahan.harga,
    masalah: bahan.masalah,
    kelebihan: bahan.kelebihan,
    gayaPersona: bahan.gayaPersona,
    durasiTarget: durasiAman(bahan.durasiTarget),
    wajah: { ada: Boolean(bahan.adaFotoWajah) },
    jumlahFotoProduk: bahan.jumlahFotoProduk ?? 0,
  });

  return {
    alat: "chatgpt",
    label: LABEL_ALAT.chatgpt,
    untuk: "Menulis naskah video dan membalas dengan JSON berisi adegan.",
    tempel: "ChatGPT (atau model lain yang bisa membalas JSON)",
    teks,
    catatan: [
      "Mulai dari sini. Dua prompt lain memakai hasil JSON dari langkah ini.",
      "Adegan pertama dan terakhir wajib rekaman sendiri, bukan dibuat AI.",
      "Kalau JSON-nya rusak, tempel ulang di tab YouTube Create untuk diperiksa.",
    ],
  };
}

/**
 * Prompt 2 — Google Flow. Satu prompt per klip, bukan satu prompt untuk semua.
 */
export function susunPromptFlow(bahan: BahanAlatVideo): PromptAlat {
  const produk = bahan.produk.trim() || "(nama produk)";
  const durasi = durasiAman(bahan.durasiTarget);
  const gaya = bahan.gayaPersona?.trim() || "UGC problem-solution";

  const teks = `Buat satu klip video vertikal 9:16 di Google Flow, panjang 5-8 detik, dari satu foto.

=== SUBJEK ===
${produk} — ${bahan.kelebihan?.trim() || "tampilkan bentuk dan pemakaian apa adanya"}.

=== ADEGAN (isi satu per klip) ===
Subjek: (tangan pemilik akun / produk / latar meja)
Aksi: (satu gerakan saja: mengangkat, menuang, memakai, membuka)
Kamera: (jarak dekat, tinggi sejajar mata, sedikit gerak maju)
Cahaya: (cahaya jendela pagi dari samping kiri)
Durasi klip: 5-8 detik, tanpa potongan di dalam klip.

=== ATURAN YANG MENGIKAT ===
- ${KUNCI_PRODUK}
- Jangan menampilkan wajah orang lain. Kalau butuh orang, pakai rekaman sendiri.
- Jangan menampilkan teks, tulisan, logo, atau merek di dalam gambar.
- Jangan menambah komponen produk yang tidak ada di foto.
- Gerakan lambat dan wajar; hindari gerak kamera yang berlebihan.

=== NEGATIF ===
${NEGATIVE_PROMPT}

Target total video ${durasi} detik, jadi siapkan sekitar ${Math.ceil(durasi / 6)} klip pendek lalu sambung di YouTube Create.`;

  return {
    alat: "flow",
    label: LABEL_ALAT.flow,
    untuk: "Membuat gambar bergerak per adegan dari foto produk.",
    tempel: "Google Flow — satu prompt untuk satu klip, bukan semua klip sekaligus",
    teks,
    catatan: [
      "Ganti isi dalam tanda kurung setiap kali membuat klip baru.",
      "Hasil Flow selalu masuk sebagai adegan \"ai\" — jangan dipakai untuk klaim pengalaman pribadi.",
      `Butuh sekitar ${Math.ceil(durasi / 6)} klip untuk video ${durasi} detik.`,
      "Kalau tidak punya foto produk, lewati Flow dan rekam sendiri.",
    ],
  };
}

/**
 * Prompt 3 — YouTube Create. Arahan perakitan, bukan naskah.
 *
 * Batas keras: kolom prompt di YouTube Create hanya menerima 900 karakter.
 * Karena itu prompt disusun dari baris-baris yang bisa dilepas satu per satu:
 * mulai dari yang paling lengkap, buang baris tambahan sampai muat, dan
 * potong paksa hanya kalau produknya sendiri sudah kepanjangan.
 */
export const BATAS_KARAKTER_YT_CREATE = 900;

/** Potong ke batas karakter tanpa memotong di tengah kata. */
export function potongKeBatas(teks: string, batas = BATAS_KARAKTER_YT_CREATE): string {
  if (teks.length <= batas) return teks;
  const kasar = teks.slice(0, Math.max(0, batas - 1));
  const spasi = kasar.lastIndexOf(" ");
  const aman = spasi > batas * 0.6 ? kasar.slice(0, spasi) : kasar;
  return `${aman.trimEnd()}…`;
}

export function susunPromptYtCreate(bahan: BahanAlatVideo): PromptAlat {
  const produk = bahan.produk.trim() || "(nama produk)";
  const durasi = durasiAman(bahan.durasiTarget);
  const wajah = Boolean(bahan.adaFotoWajah);

  const wajib = [
    `Rencana perakitan video di YouTube Create (9:16, 1080x1920, 30 fps).`,
    `Produk: ${produk}. Durasi ${durasi} dtk, tak lebih dari ${BATAS_CAPTION_DETIK} dtk.`,
    `Beri: urutan klip (rekam sendiri / dari Flow), detik mulai-selesai, titik potong di ketukan musik.`,
    `Teks layar maks 6 kata, area aman 150 px atas dan 380 px bawah.`,
    wajah
      ? `Wajah asli pemilik akun boleh jadi referensi antar-adegan.`
      : `Jangan tampilkan orang: tidak ada foto wajah referensi.`,
    `Klaim pengalaman pribadi hanya di klip rekaman sendiri. Tanpa nama marketplace.`,
    `Tutup dengan kalimat berisi #publi. Balas tabel ringkas, bukan JSON.`,
  ];

  const tambahan =
    bahan.kelebihan?.trim() && bahan.kelebihan.trim().length > 0
      ? `Kelebihan yang boleh disebut: ${bahan.kelebihan.trim()}.`
      : null;

  const susun = (pakaiTambahan: boolean) =>
    (pakaiTambahan && tambahan ? [...wajib, tambahan] : wajib).join("\n");

  const lengkap = susun(true);
  const teks = potongKeBatas(lengkap.length <= BATAS_KARAKTER_YT_CREATE ? lengkap : susun(false));

  return {
    alat: "ytcreate",
    label: LABEL_ALAT.ytcreate,
    untuk: "Merakit video di HP: urutan klip, potong beat, teks layar, ekspor.",
    tempel: "Kolom prompt YouTube Create (maksimal 900 karakter)",
    teks,
    catatan: [
      `Kolom prompt YouTube Create hanya menerima ${BATAS_KARAKTER_YT_CREATE} karakter — prompt ini sengaja dipangkas agar muat.`,
      `Auto-Captions YouTube Create berhenti di ${BATAS_CAPTION_DETIK} detik, jadi durasi total jangan lebih.`,
      "Area aman: 150 px dari atas, 380 px dari bawah. Teks di luar itu tertutup UI.",
      wajah
        ? "Foto wajah dipakai sebagai referensi supaya wajah tidak berubah antar-adegan."
        : "Tanpa foto wajah, adegan AI tidak boleh menampilkan orang sama sekali.",
    ],
  };
}

export function susunPromptAlat(alat: AlatVideo, bahan: BahanAlatVideo): PromptAlat {
  if (alat === "flow") return susunPromptFlow(bahan);
  if (alat === "ytcreate") return susunPromptYtCreate(bahan);
  return susunPromptChatGpt(bahan);
}

/** Ketiga prompt sekaligus, urut sesuai alur kerja: ChatGPT → Flow → YouTube Create. */
export function susunSemuaAlat(bahan: BahanAlatVideo): PromptAlat[] {
  return ALAT_VIDEO.map((alat) => susunPromptAlat(alat, bahan));
}

export const URUTAN_ALAT: Record<AlatVideo, string> = {
  chatgpt: "1",
  flow: "2",
  ytcreate: "3",
};

/**
 * Ambil bahan prompt dari produk yang sudah ada di Katalog.
 *
 * Dipakai supaya kamu tidak mengetik ulang produk yang sudah tersimpan di
 * "Buat posting". Nilai yang tidak ada dibiarkan kosong — prompt sudah punya
 * teks pengganti yang jujur, bukan angka karangan.
 */
export interface ProdukUntukPrompt {
  nama?: string;
  nama_internal?: string;
  varian?: string;
  harga?: string;
  deskripsi?: string;
  deskripsi_bersih?: string;
  nama_toko?: string;
  arsip?: boolean;
}

/** Deskripsi katalog bisa sangat panjang; ambil satu kalimat pertama saja. */
export function ringkasKelebihan(teks?: string, batas = 120): string | undefined {
  const bersih = teks?.replace(/\s+/g, " ").trim();
  if (!bersih) return undefined;
  if (bersih.length <= batas) return bersih;
  const potong = bersih.slice(0, batas);
  const titik = potong.lastIndexOf(". ");
  // Potong di akhir kalimat kalau kalimatnya sudah cukup panjang untuk berguna.
  if (titik > batas * 0.3) return potong.slice(0, titik + 1);
  const spasi = potong.lastIndexOf(" ");
  return `${(spasi > 40 ? potong.slice(0, spasi) : potong).trimEnd()}…`;
}

export function bahanDariProduk(
  produk: ProdukUntukPrompt,
  tambahan: Partial<BahanAlatVideo> = {},
): BahanAlatVideo {
  const nama =
    produk.nama?.trim() || produk.nama_internal?.trim() || produk.varian?.trim() || "";

  return {
    produk: nama,
    harga: produk.harga?.trim() || undefined,
    kelebihan: ringkasKelebihan(produk.deskripsi_bersih) ?? ringkasKelebihan(produk.deskripsi),
    ...tambahan,
  };
}

/** Produk yang disembunyikan tidak ditawarkan di pemilih. */
export function produkBisaDipilih<T extends ProdukUntukPrompt>(daftar: readonly T[]): T[] {
  return daftar.filter((p) => !p.arsip);
}

export { DURASI_MAKS, DURASI_MIN };
