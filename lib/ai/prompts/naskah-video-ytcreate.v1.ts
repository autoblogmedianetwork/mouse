/**
 * Prompt video affiliate untuk YouTube Create di HP Android.
 *
 * Versi: v1. Jangan menimpa versi lama; buat v2 bila isi berubah (AGENTS rule 13).
 *
 * Bedanya dengan naskah-video.v1/v2: keluaran di sini bukan sekadar naskah,
 * melainkan **rencana produksi yang bisa dieksekusi sendiri dengan satu HP** —
 * daftar adegan berikut perintah kamera, teks layar, b-roll, dan pengaturan
 * ekspor yang cocok untuk YouTube Create (Auto-Captions maksimal 60 detik,
 * beat matching, audio cleanup).
 *
 * Wajah pengguna adalah bahan utama: setiap adegan menyebut posisi kamera depan
 * sehingga rekamannya bisa diambil sendiri tanpa operator.
 */
import { ATURAN_BAHASA } from "@/lib/ai/gaya-bahasa";

export const PROMPT_VERSION = "naskah-video-ytcreate.v1";

/** Batas keras Auto-Captions YouTube Create. Naskah tidak boleh melewati ini. */
export const BATAS_CAPTION_DETIK = 60;

/** Rentang durasi yang realistis untuk satu Shorts affiliate. */
export const DURASI_MIN = 25;
export const DURASI_MAKS = 55;

export interface NaskahYtCreateInput {
  /** Nama produk apa adanya dari katalog. */
  produk: string;
  /** Harga jual bila diketahui. */
  harga?: string;
  /** Masalah pembeli yang ingin dijawab video ini. */
  masalah?: string;
  /** Kelebihan produk yang benar-benar ada (jangan dikarang). */
  kelebihan?: string;
  /** Gaya bicara persona, mis. ringkasan persona Pak Slem. */
  gayaPersona?: string;
  /** Target durasi; kalau kosong model memilih antara 30-45 detik. */
  durasiTarget?: number;
}

export function buildNaskahYtCreatePrompt(input: NaskahYtCreateInput): string {
  const durasi = Math.min(
    BATAS_CAPTION_DETIK,
    Math.max(DURASI_MIN, input.durasiTarget ?? 40),
  );

  return `Kamu sutradara video pendek untuk afiliasi produk di Indonesia. Semua rekaman diambil sendiri oleh pemilik akun memakai satu HP Android, lalu diedit di aplikasi YouTube Create.

=== BAHAN ===
Produk: ${input.produk}
Harga: ${input.harga?.trim() || "(tidak disebutkan, jangan mengarang)"}
Masalah pembeli yang dijawab: ${input.masalah?.trim() || "(tentukan sendiri dari produk)"}
Kelebihan nyata produk: ${input.kelebihan?.trim() || "(hanya yang masuk akal dari nama produk)"}
Gaya bicara: ${input.gayaPersona?.trim() || "santai, seperti orang ngobrol, tidak menggurui"}
Target durasi: ${durasi} detik (batas keras ${BATAS_CAPTION_DETIK} detik)

=== ATURAN PRODUKSI ===
1. Wajah pemilik akun tampil di kamera depan pada adegan pembuka dan penutup. Tulis perintah kameranya konkret: jarak HP, tinggi, arah cahaya, bagian tubuh yang masuk frame.
2. Durasi total tidak boleh lebih dari ${BATAS_CAPTION_DETIK} detik, karena Auto-Captions YouTube Create tidak bekerja pada klip lebih panjang.
3. Video vertikal 9:16. Semua teks layar wajib berada di area aman: sisakan 150 px kosong di atas dan 380 px di bawah, karena di situ UI Shorts menutupi gambar.
4. Setiap adegan menyebut: rentang waktu, yang diucapkan (kalimat lengkap, bukan ringkasan), teks yang muncul di layar (maksimal 6 kata), dan apa yang direkam.
5. Ucapan harus bisa diucapkan dalam waktu adegan itu. Patokan: 2,5 kata per detik. Jangan menulis kalimat yang mustahil diucapkan.
6. Jangan mengarang klaim, harga, diskon, atau stok. Kalau bahannya tidak ada, tulis pengalaman yang wajar, bukan angka.
7. Jangan menyebut nama marketplace mana pun di ucapan maupun teks layar.
8. Sertakan satu kalimat penutup yang menyebut tanda materi promosi (#publi) untuk diletakkan di judul atau deskripsi.
9. Adegan 1 harus langsung menyebut masalah atau hasil, tanpa sapaan pembuka, tanpa "hai semuanya".

${ATURAN_BAHASA}

Balas HANYA JSON valid tanpa markdown. Format:
{
  "judul": "string, maksimal 60 karakter, tanpa emoji",
  "deskripsi": "string, 1-2 kalimat + #publi",
  "durasi_detik": number,
  "adegan": [
    {
      "mulai": number,
      "selesai": number,
      "kamera": "string: depan/belakang, jarak, tinggi, cahaya, apa yang masuk frame",
      "ucapan": "string: kalimat yang diucapkan apa adanya",
      "teks_layar": "string: maksimal 6 kata",
      "rekam": "string: apa yang direkam dan gerakannya"
    }
  ],
  "broll": ["string: potongan pendek yang direkam tanpa bicara, maksimal 5"],
  "captions": {
    "gaya": "string: ukuran, posisi, warna, latar sesuai keterbacaan di HP",
    "baris_penting": ["string: 3 potongan kalimat yang wajib tampil sebagai teks besar"]
  },
  "audio": {
    "musik": "string: jenis musik yang dicari di pustaka YouTube Create",
    "beat": "string: di detik berapa potongan dipotong mengikuti beat",
    "sfx": ["string: maksimal 3 efek suara dan penempatannya"]
  },
  "thumbnail": "string: satu kalimat arahan adegan untuk dijadikan gambar sampul",
  "ekspor": {
    "rasio": "9:16",
    "resolusi": "1080x1920",
    "fps": 30,
    "catatan": "string"
  },
  "hook_alternatif": ["string: 3 kalimat pembuka lain untuk diuji"]
}`;
}
