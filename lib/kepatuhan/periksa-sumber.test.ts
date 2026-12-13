import { describe, expect, it } from "vitest";
import { periksaKepatuhan } from "./periksa";

const SHOPEE = "https://shope.ee/abc123";
const LAZADA = "https://s.lazada.co.id/s.abc";
const JARINGAN = "https://invol.co/aff/abc";
const TANPA_LINK = undefined;

const sebutMerek = "Lagi promil di Shopee, mumpung murah.";

function idTemuan(teks: string, opsi: Parameters<typeof periksaKepatuhan>[1]) {
  return periksaKepatuhan(teks, opsi).temuan.map((t) => t.id);
}

describe("aturan khusus Shopee hanya berlaku untuk link Shopee", () => {
  it("link Shopee: menyebut merek tetap ditandai", () => {
    expect(idTemuan(sebutMerek, { link: SHOPEE })).toContain("merek-marketplace");
  });

  it("link Lazada: aturan merek Shopee dilepas", () => {
    expect(idTemuan(sebutMerek, { link: LAZADA })).not.toContain("merek-marketplace");
  });

  it("link jaringan afiliasi: aturan merek Shopee juga dilepas", () => {
    expect(idTemuan(sebutMerek, { link: JARINGAN })).not.toContain("merek-marketplace");
  });

  it("tanpa link: aturan Shopee tetap dipakai supaya aman", () => {
    expect(idTemuan(sebutMerek, { link: TANPA_LINK })).toContain("merek-marketplace");
  });

  it("kata kunci merek di iklan hanya untuk link Shopee", () => {
    const iklan = { konteks: "iklan" as const };
    expect(idTemuan("Pasang iklan di kata kunci Shopee", { ...iklan, link: SHOPEE })).toContain(
      "kata-kunci-merek",
    );
    expect(
      idTemuan("Pasang iklan di kata kunci Shopee", { ...iklan, link: LAZADA }),
    ).not.toContain("kata-kunci-merek");
  });

  it("meniru identitas hanya untuk link Shopee", () => {
    const teks = "Akun resmi Shopee Indonesia, belanja di sini.";
    expect(idTemuan(teks, { link: SHOPEE })).toContain("meniru-identitas");
    expect(idTemuan(teks, { link: JARINGAN })).not.toContain("meniru-identitas");
  });
});

describe("aturan umum tetap berlaku untuk semua link afiliasi", () => {
  it("klaim kesehatan tetap ditandai di link mana pun", () => {
    for (const link of [SHOPEE, LAZADA, JARINGAN, TANPA_LINK]) {
      expect(idTemuan("Dijamin sembuh total dalam tiga hari.", { link })).toContain(
        "klaim-kesehatan",
      );
    }
  });

  it("pemendek umum tetap ditandai, termasuk untuk link non-Shopee", () => {
    const teks = "Link ada di bit.ly/promo-rak";
    expect(idTemuan(teks, { link: LAZADA })).toContain("tautan-dipendekkan");
  });

  it("shortlink resmi jaringan tidak dianggap pelanggaran", () => {
    const teks = "Link di invol.co/aff/abc";
    expect(idTemuan(teks, { link: JARINGAN })).not.toContain("tautan-dipendekkan");
  });
});

describe("catatan pengingat mengikuti sumber link", () => {
  it("link Shopee menyebut sub_id Shopee", () => {
    const hasil = periksaKepatuhan("Halo semua.", { link: SHOPEE });
    expect(hasil.catatan.join(" ")).toMatch(/sub_id/);
  });

  it("link non-Shopee tidak menyebut sub_id Shopee", () => {
    for (const link of [LAZADA, JARINGAN]) {
      const hasil = periksaKepatuhan("Halo semua.", { link });
      expect(hasil.catatan.join(" ")).not.toMatch(/sub_id/);
      expect(hasil.catatan.join(" ")).toMatch(/#publi/);
    }
  });

  it("tautan kosong tetap dapat catatan umum", () => {
    const hasil = periksaKepatuhan("Halo semua.", { link: "" });
    expect(hasil.catatan.length).toBeGreaterThan(0);
    expect(hasil.catatan.join(" ")).toMatch(/pemendek umum/);
  });
});

describe("skor tetap dihitung setelah aturan dilepas", () => {
  it("teks bersih dengan link non-Shopee mendapat skor penuh", () => {
    const hasil = periksaKepatuhan("Rak dapur ini bikin meja rapi.\n\nLink di bio. #publi", {
      link: LAZADA,
    });
    expect(hasil.lulus).toBe(true);
    expect(hasil.skor).toBe(100);
  });
});
