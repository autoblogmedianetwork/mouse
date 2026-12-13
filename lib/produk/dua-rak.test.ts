import { describe, expect, it, vi, beforeEach } from "vitest";
import { produkDrafAktif, muatProdukDuaRak, KEY_DRAFT_POSTING } from "./dua-rak";
import { KEY_PRODUK } from "./store";
import { DRAFT_KEY } from "@/features/posting/draft-posting";

/** localStorage palsu sesuai kontrak browser (konvensi kotak.test.ts). */
function pasangStorage(kandung: Record<string, string> = {}) {
  const storage = {
    getItem: (k: string) => (k in kandung ? kandung[k] : null),
    setItem: (k: string, v: string) => {
      kandung[k] = v;
    },
    removeItem: (k: string) => {
      delete kandung[k];
    },
    key: (i: number) => Object.keys(kandung)[i] ?? null,
    get length() {
      return Object.keys(kandung).length;
    },
  };
  vi.stubGlobal("window", { localStorage: storage });
  return kandung;
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

const produkA = { id: "p1", nama_internal: "Rak dapur", harga: "150000" };
const produkB = { id: "p2", nama_internal: "Sarung bantal", harga: "50000" };

describe("penjaga kunci", () => {
  it("kunci draf di dua-rak sama dengan yang dipakai alur posting", () => {
    expect(KEY_DRAFT_POSTING).toBe(DRAFT_KEY);
  });
});

describe("produkDrafAktif", () => {
  it("membaca produk dari draf yang sah", () => {
    pasangStorage({
      [KEY_DRAFT_POSTING]: JSON.stringify({ produk: produkA, teks: "halo" }),
    });
    expect(produkDrafAktif()?.id).toBe("p1");
  });

  it("memaksa arsip false supaya filter pemilih tidak membuangnya", () => {
    pasangStorage({
      [KEY_DRAFT_POSTING]: JSON.stringify({ produk: { ...produkA, arsip: true } }),
    });
    expect(produkDrafAktif()?.arsip).toBe(false);
  });

  it("null bila draf kosong, rusak, atau produk tanpa id", () => {
    expect(produkDrafAktif()).toBeNull(); // tanpa window data
    pasangStorage({ [KEY_DRAFT_POSTING]: "{rusak" });
    expect(produkDrafAktif()).toBeNull();
    pasangStorage({ [KEY_DRAFT_POSTING]: JSON.stringify({ produk: { nama: "x" } }) });
    expect(produkDrafAktif()).toBeNull();
    pasangStorage({ [KEY_DRAFT_POSTING]: JSON.stringify({ tanpaProduk: true }) });
    expect(produkDrafAktif()).toBeNull();
  });
});

describe("muatProdukDuaRak", () => {
  it("draf aktif menjadi pilihan pertama, katalog menyusul", () => {
    pasangStorage({
      [KEY_DRAFT_POSTING]: JSON.stringify({ produk: produkA }),
      [KEY_PRODUK]: JSON.stringify([produkB]),
    });
    const daftar = muatProdukDuaRak();
    expect(daftar.map((p) => p.id)).toEqual(["p1", "p2"]);
  });

  it("produk yang sama di kedua rak tidak diduplikasi", () => {
    pasangStorage({
      [KEY_DRAFT_POSTING]: JSON.stringify({ produk: produkA }),
      [KEY_PRODUK]: JSON.stringify([produkA, produkB]),
    });
    expect(muatProdukDuaRak().map((p) => p.id)).toEqual(["p1", "p2"]);
  });

  it("tanpa draf: cukup katalog", () => {
    pasangStorage({ [KEY_PRODUK]: JSON.stringify([produkB]) });
    expect(muatProdukDuaRak().map((p) => p.id)).toEqual(["p2"]);
  });

  it("tanpa keduanya: daftar kosong, bukan galat", () => {
    pasangStorage({});
    expect(muatProdukDuaRak()).toEqual([]);
  });
});
