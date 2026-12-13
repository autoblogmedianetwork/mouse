/**
 * Dua rak produk: draf aktif + katalog.
 *
 * Masalah yang dibereskan (temuan ux-flow STORY-015): produk yang diketik di
 * alur Buat posting hanya hidup di draf (`autothreads-draft-posting`) sampai
 * tombol "Simpan produk" ditekan, sementara pemilih di halaman video hanya
 * membaca katalog (`autothreads-products`). Hasilnya pemilik melihat pemilih
 * kosong padahal sudah mengisi produk.
 *
 * Aturannya jadi satu: **pembaca produk untuk dipilih membaca dua rak** —
 * produk draf aktif selalu pilihan pertama, katalog menyusul, duplikat id
 * dibuang. Fungsi ini tidak menulis apa pun: menyimpan tetap keputusan
 * pengguna (tombol "Simpan produk"), bukan efek samping membaca.
 */
import { bacaJson } from "@/lib/storage/kotak";
import { muatProduk, type ProdukRingkas } from "./store";

/**
 * Kunci draf posting. Sengaja ditulis di sini, bukan diimpor dari
 * features/posting/draft-posting.ts: lib tidak boleh bergantung ke features.
 * Ada penjaga kesamaan nilainya di dua-rak.test.ts.
 */
export const KEY_DRAFT_POSTING = "autothreads-draft-posting";

/** Baca produk dari draf aktif; null bila tidak ada atau bentuknya tidak sah. */
export function produkDrafAktif(): ProdukRingkas | null {
  const draf = bacaJson<{ produk?: unknown } | null>(
    KEY_DRAFT_POSTING,
    (nilai) =>
      typeof nilai === "object" && nilai !== null
        ? (nilai as { produk?: unknown })
        : null,
    null,
  );
  const p = draf?.produk;
  if (typeof p !== "object" || p === null) return null;
  if (typeof (p as { id?: unknown }).id !== "string") return null;
  // Produk draf tidak pernah berstatus arsip; paksa saja supaya filter
  // `produkBisaDipilih` di pemilih tidak membuangnya karena data liar.
  return { ...(p as ProdukRingkas), arsip: false };
}

/**
 * Gabungan dua rak: produk draf aktif lebih dulu (ia yang sedang dikerjakan),
 * lalu katalog. Produk dengan id yang sama tidak diduplikasi.
 */
export function muatProdukDuaRak(): ProdukRingkas[] {
  const draf = produkDrafAktif();
  const katalog = muatProduk();
  if (!draf) return katalog;
  return [draf, ...katalog.filter((p) => p.id !== draf.id)];
}
