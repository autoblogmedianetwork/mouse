/**
 * Prompt video affiliate untuk YouTube Create — v2 (referensi gambar).
 *
 * Versi: v2. v1 tidak disentuh (AGENTS rule 13).
 *
 * Yang baru di v2: naskah menyebut bahan referensi yang benar-benar kamu punya —
 * foto wajah sendiri dan foto produk — lalu membagi adegan menjadi dua sumber:
 *   "rekam"  → kamu rekam sendiri di HP (wajib untuk klaim pengalaman pribadi)
 *   "ai"     → dibuat di YouTube Create dengan prompt + gambar referensi
 * Setiap adegan "ai" membawa `prompt_ai` siap tempel dan daftar `referensi`.
 *
 * Pagar kejujuran yang mengikat: klaim pengalaman ("aku pakai dua bulan",
 * "tahan panas 12 jam karena sudah kucoba") tidak boleh memakai adegan AI.
 * Adegan AI hanya untuk ilustrasi, tekstur, suasana, dan b-roll.
 */
import { ATURAN_BAHASA } from "@/lib/ai/gaya-bahasa";

export const PROMPT_VERSION = "naskah-video-ytcreate.v2";

/** Batas keras Auto-Captions YouTube Create. */
export const BATAS_CAPTION_DETIK = 60;

export const DURASI_MIN = 25;
export const DURASI_MAKS = 55;

export interface ReferensiWajah {
  /** True kalau pengguna punya foto wajah sendiri untuk dijadikan referensi. */
  ada: boolean;
  /**
   * Catatan penampilan yang harus konsisten: pakaian, latar kamar, potongan
   * rambut, kacamata. Dipakai supaya wajah di adegan AI tidak berubah-ubah.
   */
  catatan?: string;
}

export interface NaskahYtCreateV2Input {
  produk: string;
  harga?: string;
  masalah?: string;
  kelebihan?: string;
  gayaPersona?: string;
  durasiTarget?: number;
  /** Foto wajah sendiri sebagai referensi. */
  wajah?: ReferensiWajah;
  /** Berapa foto produk yang akan diunggah sebagai referensi (0 kalau tidak ada). */
  jumlahFotoProduk?: number;
}

function deskripsiWajah(wajah?: ReferensiWajah): string {
  if (!wajah?.ada) {
    return "Tidak ada foto wajah referensi. Semua adegan yang menampilkan orang harus diisi rekaman sendiri, bukan dibuat AI.";
  }
  const catatan = wajah.catatan?.trim();
  return `Ada 1 foto wajah pemilik akun sebagai referensi identitas.${
    catatan ? ` Penampilan yang wajib konsisten: ${catatan}.` : ""
  }`;
}

function deskripsiProduk(jumlah: number): string {
  if (jumlah <= 0) {
    return "Tidak ada foto produk. Adegan produk harus direkam sendiri, dan jangan membuat adegan AI yang menampilkan bentuk produk yang tidak kamu ketahui.";
  }
  return `Ada ${jumlah} foto produk sebagai referensi bentuk, warna, dan label.`;
}

export function buildNaskahYtCreatePrompt(input: NaskahYtCreateV2Input): string {
  const durasi = Math.min(BATAS_CAPTION_DETIK, Math.max(DURASI_MIN, input.durasiTarget ?? 40));
  const jumlahFoto = Math.max(0, Math.min(6, input.jumlahFotoProduk ?? 0));
  const wajahAda = Boolean(input.wajah?.ada);

  return `Kamu sutradara video pendek untuk afiliasi produk di Indonesia. Videonya dibuat di aplikasi YouTube Create pada HP Android, dan pemilik akun akan mengunggah gambar referensi.

=== BAHAN PRODUK ===
Produk: ${input.produk}
Harga: ${input.harga?.trim() || "(tidak disebutkan — jangan mengarang angka)"}
Masalah pembeli yang dijawab: ${input.masalah?.trim() || "(tentukan sendiri dari produk)"}
Kelebihan nyata: ${input.kelebihan?.trim() || "(hanya yang masuk akal dari nama produk)"}
Gaya bicara: ${input.gayaPersona?.trim() || "santai, seperti orang ngobrol, tidak menggurui"}

=== BAHAN REFERENSI GAMBAR ===
${deskripsiWajah(input.wajah)}
${deskripsiProduk(jumlahFoto)}

=== DUA SUMBER ADEGAN ===
Tentukan sumber tiap adegan dan tulis di kolom "sumber":
- "rekam" — pemilik akun merekam sendiri di kamera depan HP.
- "ai" — dibuat di YouTube Create memakai prompt + gambar referensi.

Aturan pembagian yang mengikat:
1. Adegan pertama (hook) dan adegan terakhir (ajakan) selalu "rekam",${
    wajahAda ? " supaya penonton melihat wajah asli pemilik akun lebih dulu." : " karena videonya butuh wajah asli."
  }
2. Klaim pengalaman pribadi WAJIB "rekam": "aku pakai dua bulan", "sudah kucoba", "tahan panas dari pagi", "ini yang berubah". Tidak boleh ada adegan AI yang mengklaim pengalaman.
3. Adegan "ai" hanya untuk ilustrasi, suasana, tekstur, gerak lambat, dan b-roll. Boleh menampilkan wajah pemilik akun sebagai model, tetapi ucapannya harus netral atau tanpa ucapan.
4. Kalau tidak ada foto wajah referensi: adegan "ai" tidak boleh menampilkan orang sama sekali. Ganti dengan tangan, produk, atau latar.
5. Kalau tidak ada foto produk: adegan "ai" tidak boleh mengarang bentuk produk; pakai rekaman sendiri.

=== FORMAT PRODUKSI ===
- Durasi total tidak lebih dari ${BATAS_CAPTION_DETIK} detik (batas Auto-Captions YouTube Create). Target: ${durasi} detik.
- Vertikal 9:16. Semua teks layar di area aman: sisakan 150 px di atas dan 380 px di bawah.
- Kecepatan bicara 2,5 kata per detik; jangan menulis kalimat yang mustahil diucapkan dalam rentang waktunya.
- Setiap adegan menyebut: rentang waktu, sumber, kamera, ucapan, teks layar (maks 6 kata), dan apa yang direkam atau dihasilkan.
- Adegan "ai" wajib menyertakan "prompt_ai": satu paragraf bahasa Indonesia yang menjelaskan subjek, aksi, kamera, cahaya, latar, dan gaya secara konkret, plus "referensi": daftar nama gambar yang dipakai (pilih dari "wajah" dan "produk-1".."produk-${Math.max(jumlahFoto, 1)}").
- Adegan "ai" juga menyertakan "negatif": hal yang harus dihindari (wajah berubah, jari lebih, teks di dalam gambar, logo, merek).
- Jangan menyebut nama marketplace di ucapan, teks layar, maupun prompt_ai.
- Akhiri dengan satu kalimat penutup yang memuat #publi untuk deskripsi.
- Jangan mengarang harga, diskon, stok, atau klaim kesehatan.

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
      "sumber": "rekam | ai",
      "kamera": "string: depan/belakang, jarak, tinggi, cahaya, isi frame",
      "ucapan": "string: kalimat yang diucapkan apa adanya (kosongkan untuk adegan ai tanpa suara)",
      "teks_layar": "string: maksimal 6 kata",
      "rekam": "string: apa yang direkam dan gerakannya",
      "prompt_ai": "string: hanya untuk sumber ai, paragraf siap tempel",
      "referensi": ["string: wajah / produk-1 / produk-2 ..."],
      "negatif": "string: hanya untuk sumber ai"
    }
  ],
  "broll": ["string: maksimal 5 potongan pendek"],
  "captions": {
    "gaya": "string: ukuran, posisi, warna, latar",
    "baris_penting": ["string: 3 potongan kalimat yang wajib tampil besar"]
  },
  "audio": {
    "musik": "string: jenis musik untuk dicari di pustaka YouTube Create",
    "beat": "string: detik pemotongan mengikuti beat",
    "sfx": ["string: maksimal 3"]
  },
  "thumbnail": "string: arahan satu kalimat untuk gambar sampul",
  "ekspor": { "rasio": "9:16", "resolusi": "1080x1920", "fps": 30, "catatan": "string" },
  "hook_alternatif": ["string: 3 kalimat pembuka lain"]
}`;
}
