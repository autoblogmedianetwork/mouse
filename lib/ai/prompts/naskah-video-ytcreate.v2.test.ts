import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildNaskahYtCreatePrompt,
  BATAS_CAPTION_DETIK,
  PROMPT_VERSION,
} from "./naskah-video-ytcreate.v2";
import { ATURAN_BAHASA } from "@/lib/ai/gaya-bahasa";

const dasar = {
  produk: "Tumbler stainless 750 ml",
  harga: "185000",
  masalah: "Kopi tumpah di tas tiap pagi",
  kelebihan: "Tutup kunci, tahan panas 12 jam",
};

describe("prompt naskah video YouTube Create v2", () => {
  it("menyebut foto wajah sebagai referensi bila ada", () => {
    const teks = buildNaskahYtCreatePrompt({
      ...dasar,
      wajah: { ada: true, catatan: "kemeja biru, latar dinding putih" },
    });
    expect(teks).toContain("foto wajah pemilik akun sebagai referensi");
    expect(teks).toContain("kemeja biru, latar dinding putih");
  });

  it("melarang orang di adegan AI bila tidak ada foto wajah", () => {
    const teks = buildNaskahYtCreatePrompt({ ...dasar, wajah: { ada: false } });
    expect(teks).toContain("Tidak ada foto wajah referensi");
    expect(teks).toContain("tidak boleh menampilkan orang sama sekali");
  });

  it("menyebut jumlah foto produk referensi", () => {
    const teks = buildNaskahYtCreatePrompt({ ...dasar, jumlahFotoProduk: 3 });
    expect(teks).toContain("Ada 3 foto produk");
  });

  it("melarang mengarang bentuk produk bila tidak ada fotonya", () => {
    const teks = buildNaskahYtCreatePrompt({ ...dasar, jumlahFotoProduk: 0 });
    expect(teks).toContain("Tidak ada foto produk");
  });

  it("memaksa klaim pengalaman pribadi direkam sendiri", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain("Klaim pengalaman pribadi WAJIB \"rekam\"");
    expect(teks).toContain("Tidak boleh ada adegan AI yang mengklaim pengalaman");
  });

  it("meminta prompt_ai, referensi, dan negatif per adegan AI", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain('"prompt_ai"');
    expect(teks).toContain('"referensi"');
    expect(teks).toContain('"negatif"');
    expect(teks).toContain('"sumber": "rekam | ai"');
  });

  it("mengunci durasi ke batas Auto-Captions dan area aman", () => {
    const teks = buildNaskahYtCreatePrompt({ ...dasar, durasiTarget: 90 });
    expect(teks).toContain(`Target: ${BATAS_CAPTION_DETIK} detik`);
    expect(teks).toContain("150 px");
    expect(teks).toContain("380 px");
    expect(teks).toContain("1080x1920");
  });

  it("memuat aturan bahasa dan pagar kepatuhan", () => {
    const teks = buildNaskahYtCreatePrompt(dasar);
    expect(teks).toContain(ATURAN_BAHASA);
    expect(teks).toContain("Jangan menyebut nama marketplace");
    expect(teks).toContain("#publi");
  });

  it("versinya v2 dan v1 tetap ada di repo", () => {
    expect(PROMPT_VERSION).toBe("naskah-video-ytcreate.v2");
    expect(existsSync(join(process.cwd(), "lib", "ai", "prompts", "naskah-video-ytcreate.v1.ts"))).toBe(
      true,
    );
  });
});
