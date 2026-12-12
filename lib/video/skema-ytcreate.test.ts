import { describe, expect, it } from "vitest";
import {
  hitungSumber,
  periksaNaskahYtCreate,
  teksAdegan,
  type NaskahYtCreate,
} from "./skema-ytcreate";

const adegan = (ubah: Record<string, unknown> = {}) => ({
  mulai: 0,
  selesai: 4,
  sumber: "rekam" as const,
  kamera: "kamera depan, 45 cm, cahaya jendela di depan",
  ucapan: "Kopi tumpah di tas itu bikin pagi kacau.",
  teks_layar: "Kopi tumpah tiap pagi",
  rekam: "Rekam diri bicara ke kamera",
  ...ubah,
});

const naskah = (ubah: Record<string, unknown> = {}) => ({
  judul: "Tumbler yang bikin tas aman",
  deskripsi: "Cerita pagi yang berubah. #publi",
  durasi_detik: 40,
  adegan: [adegan(), adegan({ mulai: 4, selesai: 12, sumber: "ai" }), adegan({ mulai: 12, selesai: 20 })],
  captions: { gaya: "putih tebal, tengah layar", baris_penting: ["Kopi tumpah tiap pagi"] },
  ...ubah,
});

describe("periksaNaskahYtCreate", () => {
  it("menerima JSON sah dan membuang pagar markdown", () => {
    const hasil = periksaNaskahYtCreate("```json\n" + JSON.stringify(naskah()) + "\n```");
    expect(hasil.ok).toBe(true);
    if (hasil.ok) expect(hasil.data.adegan).toHaveLength(3);
  });

  it("menolak teks kosong dengan pesan manusia", () => {
    const hasil = periksaNaskahYtCreate("   ");
    expect(hasil.ok).toBe(false);
    if (!hasil.ok) expect(hasil.pesan).toContain("Tempel dulu");
  });

  it("menolak teks yang bukan JSON", () => {
    const hasil = periksaNaskahYtCreate("Ini naskahnya: judul bagus");
    expect(hasil.ok).toBe(false);
    if (!hasil.ok) expect(hasil.pesan).toContain("belum JSON yang sah");
  });

  it("menyebut lokasi kesalahan saat bentuknya kurang", () => {
    const hasil = periksaNaskahYtCreate(JSON.stringify(naskah({ durasi_detik: 120 })));
    expect(hasil.ok).toBe(false);
    if (!hasil.ok) {
      expect(hasil.pesan).toContain("durasi_detik");
      expect(hasil.pesan).toContain("ChatGPT");
    }
  });

  it("menolak adegan AI yang mengucapkan pengalaman pribadi", () => {
    const hasil = periksaNaskahYtCreate(
      JSON.stringify(
        naskah({
          adegan: [
            adegan(),
            adegan({ sumber: "ai", ucapan: "Aku pakai dua bulan, ini hasilnya." }),
            adegan({ mulai: 12, selesai: 20 }),
          ],
        }),
      ),
    );
    expect(hasil.ok).toBe(false);
    if (!hasil.ok) expect(hasil.pesan).toContain("pengalaman");
  });

  it("mengizinkan adegan AI tanpa klaim pengalaman", () => {
    const hasil = periksaNaskahYtCreate(
      JSON.stringify(
        naskah({
          adegan: [
            adegan(),
            adegan({ sumber: "ai", ucapan: "", prompt_ai: "Tangan menuang kopi ke tumbler, gerak lambat" }),
            adegan({ mulai: 12, selesai: 20 }),
          ],
        }),
      ),
    );
    expect(hasil.ok).toBe(true);
  });
});

describe("hitungSumber", () => {
  it("menghitung adegan rekam dan AI", () => {
    const hasil = periksaNaskahYtCreate(JSON.stringify(naskah()));
    expect(hasil.ok).toBe(true);
    if (hasil.ok) expect(hitungSumber(hasil.data)).toEqual({ rekam: 2, ai: 1 });
  });
});

describe("teksAdegan", () => {
  it("menyertakan prompt AI dan referensi hanya pada adegan AI", () => {
    const data = naskah({
      adegan: [
        adegan(),
        adegan({
          sumber: "ai",
          prompt_ai: "Tangan menuang kopi, gerak lambat, cahaya pagi",
          referensi: ["wajah", "produk-1"],
          negatif: "wajah berubah, jari lebih",
        }),
        adegan({ mulai: 12, selesai: 20 }),
      ],
    }) as NaskahYtCreate;

    const ai = teksAdegan(data.adegan[1], 1);
    expect(ai).toContain("Prompt AI: Tangan menuang kopi");
    expect(ai).toContain("Referensi: wajah, produk-1");
    expect(ai).toContain("Hindari: wajah berubah");

    const rekam = teksAdegan(data.adegan[0], 0);
    expect(rekam).toContain("rekam sendiri");
    expect(rekam).not.toContain("Prompt AI");
  });
});
