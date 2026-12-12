import { describe, expect, it } from "vitest";
import {
  buildNaskahYtCreatePrompt,
  BATAS_CAPTION_DETIK,
  DURASI_MAKS,
  DURASI_MIN,
  PROMPT_VERSION,
} from "./naskah-video-ytcreate.v1";
import { ATURAN_BAHASA } from "@/lib/ai/gaya-bahasa";

const dasar = {
  produk: "Tumbler stainless 750 ml",
  harga: "185000",
  masalah: "Kopi tumpah di tas tiap pagi",
  kelebihan: "Tutup kunci, tahan panas 12 jam",
  gayaPersona: "santai, tidak menggurui",
};

describe("prompt naskah video YouTube Create v1", () => {
  it("menyisipkan bahan produk ke dalam prompt", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("Tumbler stainless 750 ml");
    expect(teks).toContain("185000");
    expect(teks).toContain("Kopi tumpah di tas tiap pagi");
    expect(teks).toContain("Tutup kunci");
  });

  it("memuat aturan bahasa bersama", () => {
    expect(buildNaskahYtCreatePrompt(dasar)).toContain(ATURAN_BAHASA);
  });

  it("mengunci durasi di bawah batas Auto-Captions", () => {
    expect(BATAS_CAPTION_DETIK).toBe(60);
    const teks = buildNaskahYtCreatePrompt({ ...dasar, durasiTarget: 120 });
    // Target 120 detik harus dijepit ke batas keras.
    expect(teks).toContain(`Target durasi: ${BATAS_CAPTION_DETIK} detik`);
    expect(teks).toContain("tidak boleh lebih dari 60 detik");
  });

  it("menjepit durasi terlalu pendek ke batas bawah", () => {
    const teks = buildNaskahYtCreatePrompt({ ...dasar, durasiTarget: 5 });
    expect(teks).toContain(`Target durasi: ${DURASI_MIN} detik`);
  });

  it("memakai durasi bawaan yang masuk akal bila tidak diisi", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("Target durasi: 40 detik");
    expect(DURASI_MAKS).toBeGreaterThanOrEqual(40);
  });

  it("mewajibkan wajah di kamera depan dan ukuran ekspor realistis", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("Wajah pemilik akun");
    expect(teks).toContain("kamera depan");
    expect(teks).toContain("1080");
    expect(teks).toContain("1920");
    expect(teks).toContain("9:16");
  });

  it("menyebut area aman dengan angka piksel", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("150 px");
    expect(teks).toContain("380 px");
  });

  it("memuat pagar kepatuhan dan tanda materi promosi", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("Jangan menyebut nama marketplace");
    expect(teks).toContain("#publi");
    expect(teks).toContain("Jangan mengarang klaim");
  });

  it("melarang sapaan pembuka yang membuang tiga detik pertama", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("tanpa sapaan pembuka");
  });

  it("meminta keluaran JSON dengan kunci yang dipakai UI", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    for (const kunci of ['"adegan"', '"teks_layar"', '"broll"', '"captions"', '"ekspor"', '"hook_alternatif"']) {
      expect(teks).toContain(kunci);
    }
  });

  it("versinya tetap v1 agar riwayat prompt tidak tertimpa", () => {
    expect(PROMPT_VERSION).toBe("naskah-video-ytcreate.v1");
  });
});
