import { describe, expect, it } from "vitest";
import { KUNCI_PRODUK } from "@/lib/video/prompt-flow";
import {
  ALAT_VIDEO,
  alatValid,
  durasiAman,
  susunPromptAlat,
  susunPromptChatGpt,
  susunPromptFlow,
  susunPromptYtCreate,
  susunSemuaAlat,
  BATAS_KARAKTER_YT_CREATE,
  potongKeBatas,
  bahanDariProduk,
  produkBisaDipilih,
  ringkasKelebihan,
  type BahanAlatVideo,
} from "./prompt-per-alat";

describe("potongKeBatas", () => {
  it("membiarkan teks pendek apa adanya", () => {
    expect(potongKeBatas("halo dunia", 900)).toBe("halo dunia");
  });

  it("memotong di batas kata, bukan di tengah kata", () => {
    const hasil = potongKeBatas("kata ".repeat(400), 900);
    expect(hasil.length).toBeLessThanOrEqual(900);
    expect(hasil.endsWith("…")).toBe(true);
    expect(hasil).not.toContain("kat…");
  });
});

const bahan: BahanAlatVideo = {
  produk: "Rak dapur susun tiga",
  harga: "Rp 89.000",
  masalah: "Piring menumpuk di meja",
  kelebihan: "Bisa dibongkar pasang",
  durasiTarget: 35,
  adaFotoWajah: true,
  jumlahFotoProduk: 2,
};

describe("durasiAman", () => {
  it("menjepit ke rentang YouTube Create", () => {
    expect(durasiAman(10)).toBe(25);
    expect(durasiAman(120)).toBe(60);
    expect(durasiAman(35)).toBe(35);
  });

  it("memakai 40 detik saat nilai tidak masuk akal", () => {
    expect(durasiAman(Number.NaN)).toBe(40);
    expect(durasiAman(undefined)).toBe(40);
  });
});

describe("alatValid", () => {
  it("hanya menerima tiga alat", () => {
    expect(alatValid("chatgpt")).toBe(true);
    expect(alatValid("flow")).toBe(true);
    expect(alatValid("ytcreate")).toBe(true);
    expect(alatValid("premiere")).toBe(false);
  });
});

describe("susunPromptChatGpt", () => {
  const hasil = susunPromptChatGpt(bahan);

  it("membawa produk dan meminta JSON", () => {
    expect(hasil.teks).toContain("Rak dapur susun tiga");
    expect(hasil.teks).toContain("Balas HANYA JSON");
    expect(hasil.tempel.toLowerCase()).toContain("chatgpt");
  });

  it("menyebut batas caption, bukan durasi bebas", () => {
    expect(hasil.teks).toContain("60 detik");
    expect(hasil.teks).toContain("35 detik");
  });

  it("melarang nama marketplace", () => {
    expect(hasil.teks).not.toMatch(/shopee|tokopedia|tiktok/i);
  });

  it("punya catatan yang bisa dibaca manusia", () => {
    expect(hasil.catatan.length).toBeGreaterThan(1);
  });
});

describe("susunPromptFlow", () => {
  const hasil = susunPromptFlow(bahan);

  it("satu klip per prompt, bukan semua adegan", () => {
    expect(hasil.teks).toContain("5-8 detik");
    expect(hasil.teks).toContain("9:16");
    expect(hasil.tempel).toContain("satu prompt untuk satu klip");
  });

  it("membawa pagar produk dan daftar negatif", () => {
    expect(hasil.teks).toContain(KUNCI_PRODUK);
    expect(hasil.teks).toContain("NEGATIF");
  });

  it("tidak memakai nama marketplace", () => {
    expect(hasil.teks).not.toMatch(/shopee|tokopedia|tiktok/i);
  });

  it("menghitung jumlah klip dari durasi", () => {
    expect(hasil.catatan.join(" ")).toMatch(/\d+ klip/);
  });
});

describe("susunPromptYtCreate", () => {
  const hasil = susunPromptYtCreate(bahan);

  it("memberi arahan perakitan, bukan naskah baru", () => {
    expect(hasil.teks).toContain("urutan klip");
    expect(hasil.teks).toContain("1080x1920");
    expect(hasil.teks).toContain("30 fps");
  });

  it("tidak pernah melebihi 900 karakter", () => {
    expect(hasil.teks.length).toBeLessThanOrEqual(BATAS_KARAKTER_YT_CREATE);
  });

  it("tetap muat walau nama produk dan kelebihan panjang", () => {
    const panjang = susunPromptYtCreate({
      ...bahan,
      produk: "Rak dapur susun tiga tingkat anti karat dengan roda dan penutup debu edisi lengkap".repeat(3),
      kelebihan: "Bisa dibongkar pasang, tahan air, anti rayap, mudah dipindah, dan tidak perlu alat khusus".repeat(2),
    });
    expect(panjang.teks.length).toBeLessThanOrEqual(BATAS_KARAKTER_YT_CREATE);
    expect(panjang.teks.length).toBeGreaterThan(50);
  });

  it("menyebut area aman dan #publi", () => {
    expect(hasil.teks).toContain("150 px");
    expect(hasil.teks).toContain("380 px");
    expect(hasil.teks).toContain("#publi");
  });

  it("menyatakan ada tidaknya foto wajah", () => {
    expect(hasil.teks).toContain("Wajah asli pemilik akun boleh jadi referensi");
    const tanpa = susunPromptYtCreate({ ...bahan, adaFotoWajah: false });
    expect(tanpa.teks).toContain("Jangan tampilkan orang");
  });

  it("tidak memakai nama marketplace", () => {
    expect(hasil.teks).not.toMatch(/shopee|tokopedia|tiktok/i);
  });
});

describe("bahanDariProduk", () => {
  it("memakai nama, lalu nama_internal, lalu varian", () => {
    expect(bahanDariProduk({ nama: "Rak Dapur" }).produk).toBe("Rak Dapur");
    expect(bahanDariProduk({ nama_internal: "rak-01" }).produk).toBe("rak-01");
    expect(bahanDariProduk({ varian: "Warna putih" }).produk).toBe("Warna putih");
  });

  it("membawa harga dan meringkas kelebihan dari deskripsi bersih", () => {
    const hasil = bahanDariProduk({ nama: "Rak", harga: "  Rp 89.000 " }, { masalah: "Piring menumpuk" });
    expect(hasil.harga).toBe("Rp 89.000");
    expect(hasil.masalah).toBe("Piring menumpuk");
    expect(hasil.kelebihan).toBeUndefined();
  });

  it("deskripsi bersih menang atas deskripsi mentah", () => {
    const hasil = bahanDariProduk({ nama: "Rak", deskripsi: "mentah", deskripsi_bersih: "bersih" });
    expect(hasil.kelebihan).toBe("bersih");
  });

  it("produk tanpa data tidak menghasilkan prompt rusak", () => {
    const kosong = bahanDariProduk({});
    expect(kosong.produk).toBe("");
    expect(susunPromptAlat("ytcreate", kosong).teks.length).toBeLessThanOrEqual(BATAS_KARAKTER_YT_CREATE);
  });
});

describe("ringkasKelebihan", () => {
  it("mengembalikan undefined untuk teks kosong", () => {
    expect(ringkasKelebihan(undefined)).toBeUndefined();
    expect(ringkasKelebihan("   ")).toBeUndefined();
  });

  it("memotong kalimat panjang di batas kata", () => {
    const hasil = ringkasKelebihan("kata ".repeat(80), 60);
    expect(hasil).toBeDefined();
    expect((hasil as string).length).toBeLessThanOrEqual(61);
    expect(hasil as string).toContain("…");
  });

  it("memotong di akhir kalimat bila ada titik", () => {
    const hasil = ringkasKelebihan("Rak kokoh dan ringan. " + "x".repeat(200), 60);
    expect(hasil).toBe("Rak kokoh dan ringan.");
  });
});

describe("produkBisaDipilih", () => {
  it("menyembunyikan produk berarsip", () => {
    const daftar = [{ nama: "A" }, { nama: "B", arsip: true }];
    expect(produkBisaDipilih(daftar).map((p) => p.nama)).toEqual(["A"]);
  });
});

describe("susunPromptAlat dan susunSemuaAlat", () => {
  it("mengembalikan alat yang diminta", () => {
    for (const alat of ALAT_VIDEO) {
      expect(susunPromptAlat(alat, bahan).alat).toBe(alat);
    }
  });

  it("tiga prompt berbeda, bukan salinan satu sama lain", () => {
    const semua = susunSemuaAlat(bahan);
    expect(semua).toHaveLength(3);
    const teks = semua.map((p) => p.teks);
    expect(new Set(teks).size).toBe(3);
  });

  it("urutan kerja ChatGPT dulu, YouTube Create terakhir", () => {
    const semua = susunSemuaAlat(bahan);
    expect(semua[0].alat).toBe("chatgpt");
    expect(semua[2].alat).toBe("ytcreate");
  });

  it("produk kosong tetap menghasilkan prompt, bukan galat", () => {
    const hasil = susunPromptAlat("chatgpt", { produk: "" });
    expect(hasil.teks.length).toBeGreaterThan(100);
  });
});
