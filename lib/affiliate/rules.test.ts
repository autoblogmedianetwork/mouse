import { describe, expect, it } from "vitest";
import {
  ATURAN_MARKETPLACE,
  DOMAIN_PENDEK_RESMI,
  deteksiLinkAfiliasi,
  deteksiMarketplaceLink,
  labelMarketplace,
  linkPendekResmi,
} from "./rules";

describe("deteksi marketplace dari link (Fase 4-A, versi manual)", () => {
  it("link kosong -> null", () => {
    expect(deteksiMarketplaceLink("")).toBeNull();
    expect(deteksiMarketplaceLink("   ")).toBeNull();
    expect(deteksiMarketplaceLink(undefined)).toBeNull();
  });

  it("shopee: produk dan shortlink", () => {
    expect(deteksiMarketplaceLink("https://shopee.co.id/kaos-premium-i.123.456")).toBe("shopee");
    expect(deteksiMarketplaceLink("https://s.shopee.co.id/xYz?utm=wa")).toBe("shopee");
  });

  it("tokopedia: produk dan shortlink", () => {
    expect(deteksiMarketplaceLink("https://www.tokopedia.com/tokobaju/kaos")).toBe("tokopedia");
    expect(deteksiMarketplaceLink("https://vt.tokopedia.com/abc12")).toBe("tokopedia");
  });

  it("tiktok shop", () => {
    expect(deteksiMarketplaceLink("https://www.tiktok.com/@toko/video/123")).toBe("tiktok");
    expect(deteksiMarketplaceLink("https://vt.tiktok.com/ZSabc/")).toBe("tiktok");
  });

  it("domain asing -> lainnya, huruf besar tetap terdeteksi", () => {
    expect(deteksiMarketplaceLink("https://tokopedia.com/X")).toBe("tokopedia");
    expect(deteksiMarketplaceLink("https://situs-lain.com/produk")).toBe("lainnya");
    expect(deteksiMarketplaceLink("https://SHOPEE.CO.ID/ABC")).toBe("shopee");
  });

  it("marketplace lain juga dikenali", () => {
    expect(deteksiMarketplaceLink("https://www.lazada.co.id/products/x")).toBe("lazada");
    expect(deteksiMarketplaceLink("https://s.lazada.co.id/s.AbC")).toBe("lazada");
    expect(deteksiMarketplaceLink("https://www.blibli.com/p/x")).toBe("blibli");
    expect(deteksiMarketplaceLink("https://www.bukalapak.com/p/x")).toBe("bukalapak");
    expect(deteksiMarketplaceLink("https://tk.bukalapak.com/x")).toBe("bukalapak");
  });

  it("jaringan afiliasi non-marketplace dikenali sebagai jaringan", () => {
    expect(deteksiMarketplaceLink("https://invol.co/aff/abc")).toBe("jaringan");
    expect(deteksiMarketplaceLink("https://shop.involve.asia/x")).toBe("jaringan");
    expect(deteksiMarketplaceLink("https://accesstrade.co.id/track?url=x")).toBe("jaringan");
    expect(deteksiMarketplaceLink("https://amzn.to/3abc")).toBe("jaringan");
    expect(deteksiMarketplaceLink("https://www.awin1.com/cread.php?awinmid=1")).toBe("jaringan");
  });

  it("shope.ee dikenali sebagai Shopee Affiliate, bukan lainnya", () => {
    expect(deteksiMarketplaceLink("https://shope.ee/abc123")).toBe("shopee");
    expect(labelMarketplace("https://shope.ee/abc123")).toBe("Shopee Affiliate");
  });

  it("label UI: null untuk kosong, nama untuk lainnya", () => {
    expect(labelMarketplace("")).toBeNull();
    expect(labelMarketplace("https://s.shopee.co.id/x")).toBe("Shopee");
    expect(labelMarketplace("https://situs-lain.com/x")).toBe("Lainnya / tidak dikenali");
  });

  it("setiap jenis punya instruksi dan label", () => {
    const semua = Object.keys(ATURAN_MARKETPLACE) as Array<keyof typeof ATURAN_MARKETPLACE>;
    expect(semua.length).toBeGreaterThanOrEqual(8);
    for (const kunci of semua) {
      expect(ATURAN_MARKETPLACE[kunci].label.length).toBeGreaterThan(0);
      expect(ATURAN_MARKETPLACE[kunci].instruksi.length).toBeGreaterThan(20);
    }
  });
});

describe("deteksiLinkAfiliasi", () => {
  it("membedakan marketplace, jaringan, dan tidak dikenal", () => {
    expect(deteksiLinkAfiliasi("https://shopee.co.id/x")?.sumber).toBe("marketplace");
    expect(deteksiLinkAfiliasi("https://invol.co/x")?.sumber).toBe("jaringan");
    expect(deteksiLinkAfiliasi("https://contoh.com/x")?.sumber).toBe("tidak-dikenal");
  });

  it("memberi label spesifik per jaringan", () => {
    expect(deteksiLinkAfiliasi("https://invol.co/x")?.label).toBe("Involve Asia");
    expect(deteksiLinkAfiliasi("https://accesstrade.co.id/x")?.label).toBe("Accesstrade");
    expect(deteksiLinkAfiliasi("https://amzn.to/x")?.label).toBe("Amazon Associates");
    expect(deteksiLinkAfiliasi("https://www.lazada.co.id/x")?.label).toBe("Lazada");
  });

  it("link di luar daftar tidak pernah ditolak, hanya disebut tidak dikenal", () => {
    const hasil = deteksiLinkAfiliasi("https://toko-lokal.example/produk?aff=1");
    expect(hasil?.jenis).toBe("lainnya");
    expect(hasil?.domain).toBeNull();
  });

  it("tautan kosong tetap null", () => {
    expect(deteksiLinkAfiliasi("")).toBeNull();
    expect(deteksiLinkAfiliasi(null)).toBeNull();
  });
});

describe("linkPendekResmi", () => {
  it("shortlink resmi marketplace dan jaringan bukan pelanggaran", () => {
    for (const url of [
      "https://shope.ee/abc",
      "https://s.shopee.co.id/abc",
      "https://vt.tiktok.com/ZS1/",
      "https://tokopedia.link/abc",
      "https://s.lazada.co.id/s.abc",
      "https://invol.co/aff/abc",
      "https://amzn.to/3abc",
    ]) {
      expect(linkPendekResmi(url)).toBe(true);
    }
  });

  it("tautan biasa dan pemendek umum bukan shortlink resmi", () => {
    expect(linkPendekResmi("https://shopee.co.id/x")).toBe(false);
    expect(linkPendekResmi("https://bit.ly/abc")).toBe(false);
    expect(linkPendekResmi("")).toBe(false);
  });

  it("daftar domain resmi tidak kosong", () => {
    expect(DOMAIN_PENDEK_RESMI.length).toBeGreaterThan(5);
    expect(DOMAIN_PENDEK_RESMI).toContain("shope.ee");
  });
});
