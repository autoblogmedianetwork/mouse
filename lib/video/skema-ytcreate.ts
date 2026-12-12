/**
 * Skema naskah YouTube Create (v2).
 *
 * Dipakai untuk memeriksa JSON yang ditempel balik dari ChatGPT sebelum
 * ditampilkan sebagai daftar rekaman. Sama seperti alur video yang sudah ada:
 * aplikasi tidak memanggil AI, hanya menyusun prompt dan memeriksa bentuk
 * jawabannya. Pesan galat ditulis untuk manusia, bukan untuk mesin.
 */
import { z } from "zod";

export const ADEGAN_YTCREATE = z.object({
  mulai: z.number().min(0),
  selesai: z.number().min(0),
  sumber: z.enum(["rekam", "ai"]),
  kamera: z.string().min(3),
  ucapan: z.string(),
  teks_layar: z.string(),
  rekam: z.string().min(3),
  prompt_ai: z.string().optional(),
  referensi: z.array(z.string()).optional(),
  negatif: z.string().optional(),
});

export const SKEMA_YTCREATE = z.object({
  judul: z.string().min(1).max(120),
  deskripsi: z.string().min(1),
  durasi_detik: z.number().min(10).max(60),
  adegan: z.array(ADEGAN_YTCREATE).min(3).max(14),
  broll: z.array(z.string()).max(5).optional(),
  captions: z.object({
    gaya: z.string(),
    baris_penting: z.array(z.string()).max(5),
  }),
  audio: z
    .object({
      musik: z.string(),
      beat: z.string(),
      sfx: z.array(z.string()).max(3).optional(),
    })
    .optional(),
  thumbnail: z.string().optional(),
  ekspor: z
    .object({
      rasio: z.string(),
      resolusi: z.string(),
      fps: z.number(),
      catatan: z.string().optional(),
    })
    .optional(),
  hook_alternatif: z.array(z.string()).max(5).optional(),
});

export type NaskahYtCreate = z.infer<typeof SKEMA_YTCREATE>;
export type AdeganYtCreate = z.infer<typeof ADEGAN_YTCREATE>;

export type HasilPeriksaNaskah =
  | { ok: true; data: NaskahYtCreate }
  | { ok: false; pesan: string };

/**
 * Periksa teks JSON mentah. Kosongkan pagar berpagar markdown yang biasa
 * ditambahkan model, lalu laporkan kesalahan pertama dalam bahasa manusia.
 */
export function periksaNaskahYtCreate(mentah: string): HasilPeriksaNaskah {
  const bersih = (mentah ?? "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  if (bersih === "") {
    return { ok: false, pesan: "Tempel dulu JSON jawabannya." };
  }

  let json: unknown;
  try {
    json = JSON.parse(bersih);
  } catch {
    return {
      ok: false,
      pesan: "Teks ini belum JSON yang sah. Pastikan dimulai dengan { dan diakhiri } tanpa penjelasan tambahan.",
    };
  }

  const hasil = SKEMA_YTCREATE.safeParse(json);
  if (!hasil.success) {
    const masalah = hasil.error.issues[0];
    const lokasi = masalah.path.length > 0 ? ` di "${masalah.path.join(".")}"` : "";
    return {
      ok: false,
      pesan: `Ada bagian yang belum sesuai${lokasi}: ${masalah.message}. Minta ChatGPT memperbaikinya, lalu tempel ulang.`,
    };
  }

  // Pagar kejujuran: klaim pengalaman tidak boleh berasal dari adegan AI.
  const klaim =
    /(\baku\b|\bsaya\b)[^.]{0,40}(pakai|coba|beli|pake)[^.]{0,40}(\bbulan\b|\bminggu\b|\bhari\b)/i;
  const aiMengklaim = hasil.data.adegan.filter((a) => a.sumber === "ai" && klaim.test(a.ucapan));
  if (aiMengklaim.length > 0) {
    return {
      ok: false,
      pesan:
        "Ada adegan AI yang mengucapkan pengalaman pribadi. Adegan AI hanya untuk ilustrasi; pengalaman harus direkam sendiri. Minta ChatGPT memindahkannya ke adegan \"rekam\".",
    };
  }

  return { ok: true, data: hasil.data };
}

/** Hitung berapa yang harus direkam vs dibuat AI, untuk ringkasan di UI. */
export function hitungSumber(naskah: NaskahYtCreate): { rekam: number; ai: number } {
  return naskah.adegan.reduce(
    (akumulasi, a) => {
      akumulasi[a.sumber] += 1;
      return akumulasi;
    },
    { rekam: 0, ai: 0 },
  );
}

/** Teks adegan siap tempel ke catatan/rekaman. */
export function teksAdegan(a: AdeganYtCreate, indeks: number): string {
  const baris = [
    `Adegan ${indeks + 1} · ${a.mulai}-${a.selesai} detik · ${a.sumber === "ai" ? "dibuat AI" : "rekam sendiri"}`,
    `Kamera: ${a.kamera}`,
    a.ucapan ? `Ucapkan: ${a.ucapan}` : "Tanpa ucapan",
    a.teks_layar ? `Teks layar: ${a.teks_layar}` : "",
    `Kerjakan: ${a.rekam}`,
  ];
  if (a.sumber === "ai" && a.prompt_ai) {
    baris.push(`Prompt AI: ${a.prompt_ai}`);
    if (a.referensi?.length) baris.push(`Referensi: ${a.referensi.join(", ")}`);
    if (a.negatif) baris.push(`Hindari: ${a.negatif}`);
  }
  return baris.filter(Boolean).join("\n");
}
