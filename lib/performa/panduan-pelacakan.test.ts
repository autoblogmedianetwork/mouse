import { describe, expect, it } from "vitest";
import { PANDUAN_SUB_ID } from "./panduan-sub-id";
import {
  CATATAN_PELACAKAN_UMUM,
  PANDUAN_PER_SUMBER,
  SUMBER_PELACAKAN,
  panduanPelacakanUntuk,
  panduanPelacakanUntukLink,
  semuaPanduanPelacakan,
} from "./panduan-pelacakan";

describe("PANDUAN_PER_SUMBER", () => {
  it("setiap sumber punya teks lengkap", () => {
    for (const jenis of SUMBER_PELACAKAN) {
      const p = PANDUAN_PER_SUMBER[jenis];
      expect(p.label.length).toBeGreaterThan(0);
      expect(p.tempat.length).toBeGreaterThan(20);
      expect(p.format.length).toBeGreaterThan(20);
      expect(p.larangan.length).toBeGreaterThan(20);
    }
  });

  it("Shopee memakai teks resmi dari panduan-sub-id, bukan salinan baru", () => {
    expect(PANDUAN_PER_SUMBER.shopee.tempat).toBe(PANDUAN_SUB_ID.tempat);
    expect(PANDUAN_PER_SUMBER.shopee.format).toBe(PANDUAN_SUB_ID.format);
    expect(PANDUAN_PER_SUMBER.shopee.larangan).toBe(PANDUAN_SUB_ID.larangan);
  });

  it("sumber non-Shopee tidak memakai pasal khusus Shopee", () => {
    for (const jenis of SUMBER_PELACAKAN.filter((j) => j !== "shopee")) {
      const semua = `${PANDUAN_PER_SUMBER[jenis].tempat} ${PANDUAN_PER_SUMBER[jenis].format} ${PANDUAN_PER_SUMBER[jenis].larangan}`;
      expect(semua).not.toMatch(/pasal 2\.6|pasal 6\.3/);
    }
  });

  it("jaringan afiliasi menyebut nama jaringan yang didukung", () => {
    const p = PANDUAN_PER_SUMBER.jaringan;
    expect(p.tempat).toMatch(/Involve Asia/);
    expect(p.tempat).toMatch(/Accesstrade/);
  });

  it("tidak ada panduan yang menyuruh memakai pemendek umum", () => {
    for (const p of semuaPanduanPelacakan()) {
      const semua = `${p.tempat} ${p.format} ${p.larangan}`;
      expect(semua).not.toMatch(/pakai bit\.ly|gunakan bit\.ly/i);
    }
  });
});

describe("panduanPelacakanUntuk", () => {
  it("mengembalikan panduan sesuai jenis", () => {
    expect(panduanPelacakanUntuk("lazada").label).toBe("Lazada");
    expect(panduanPelacakanUntuk("jaringan").label).toBe("Jaringan afiliasi");
  });

  it("null dan undefined jatuh ke panduan umum", () => {
    expect(panduanPelacakanUntuk(null).label).toBe("Sumber lain");
    expect(panduanPelacakanUntuk(undefined).label).toBe("Sumber lain");
  });
});

describe("panduanPelacakanUntukLink", () => {
  it("mendeteksi sumber dari link nyata", () => {
    expect(panduanPelacakanUntukLink("https://shope.ee/abc").label).toBe("Shopee");
    expect(panduanPelacakanUntukLink("https://s.lazada.co.id/s.abc").label).toBe("Lazada");
    expect(panduanPelacakanUntukLink("https://invol.co/aff/x").label).toBe("Jaringan afiliasi");
    expect(panduanPelacakanUntukLink("https://vt.tiktok.com/ZS1/").label).toBe("TikTok Shop");
  });

  it("link kosong atau tak dikenal tidak melempar galat", () => {
    expect(panduanPelacakanUntukLink("").label).toBe("Sumber lain");
    expect(panduanPelacakanUntukLink(null).label).toBe("Sumber lain");
    expect(panduanPelacakanUntukLink("https://toko-lokal.example/x").label).toBe("Sumber lain");
  });
});

describe("catatan umum", () => {
  it("menyebut satu kode per konten dan larangan pemendek", () => {
    const teks = CATATAN_PELACAKAN_UMUM.join(" ");
    expect(teks).toMatch(/Satu kode per konten/);
    expect(teks).toMatch(/bit\.ly/);
  });
});

describe("keunikan label", () => {
  it("tidak ada dua sumber dengan label sama", () => {
    const label = SUMBER_PELACAKAN.map((j) => PANDUAN_PER_SUMBER[j].label);
    expect(new Set(label).size).toBe(label.length);
  });
});
