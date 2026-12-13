/**
 * Aturan marketplace sisi produk & link (Fase 4-A, versi manual).
 *
 * Menepati janji Workflow bagian 6: aturan konten per marketplace disimpan di
 * sini dan diperiksa di checklist. TANPA API, TANPA scraping: marketplace
 * dideteksi dari link yang user tempel sendiri, dan aturan hanya berupa
 * instruksi tulisan untuk prompt + label di UI.
 */

export type MarketplaceProduk =
  | "shopee"
  | "tokopedia"
  | "tiktok"
  | "lazada"
  | "blibli"
  | "bukalapak"
  | "jaringan"
  | "lainnya";

/** Sumber link: marketplace, jaringan afiliasi (Involve, Accesstrade, dst), atau tak dikenal. */
export type JenisSumber = "marketplace" | "jaringan" | "tidak-dikenal";

export interface AturanMarketplace {
  label: string;
  /** Hashtag khas marketplace (opsional; platform tanpa hashtag mengabaikan). */
  hashtag: readonly string[];
  /** Instruksi satu-dua kalimat untuk prompt generate. */
  instruksi: string;
}

/**
 * Pola domain — lowercase, dicek dengan includes() supaya subdomain dan shortlink
 * resmi ikut terdeteksi.
 *
 * Aturan produk (PRODUCT.md): semua link afiliasi boleh dipakai, bukan hanya
 * Shopee. Marketplace dan jaringan afiliasi sama-sama dikenali; yang tidak
 * dikenali tetap diterima sebagai "lainnya" dan tidak diblokir.
 */
const POLA_DOMAIN: Array<{
  marketplace: MarketplaceProduk;
  domain: string;
  /** Label spesifik; kosong berarti pakai label jenisnya. */
  label?: string;
  /** Domain shortlink resmi milik marketplace/jaringan, bukan pemendek umum. */
  resmi?: boolean;
}> = [
  { marketplace: "shopee", domain: "s.shopee.co.id", resmi: true },
  { marketplace: "shopee", domain: "shope.ee", label: "Shopee Affiliate", resmi: true },
  { marketplace: "shopee", domain: "shopee.co.id" },
  { marketplace: "shopee", domain: "shopee.id" },
  { marketplace: "tokopedia", domain: "vt.tokopedia.com", resmi: true },
  { marketplace: "tokopedia", domain: "tokopedia.link", resmi: true },
  { marketplace: "tokopedia", domain: "tokopedia.com" },
  { marketplace: "tiktok", domain: "vt.tiktok.com", resmi: true },
  { marketplace: "tiktok", domain: "tiktok.com" },
  { marketplace: "lazada", domain: "s.lazada.co.id", resmi: true },
  { marketplace: "lazada", domain: "lazada.co.id" },
  { marketplace: "lazada", domain: "lazada.com" },
  { marketplace: "blibli", domain: "blibli.com" },
  { marketplace: "bukalapak", domain: "tk.bukalapak.com", resmi: true },
  { marketplace: "bukalapak", domain: "bukalapak.com" },
  // Jaringan afiliasi: link-nya bukan dari marketplace, tapi tetap sah dipakai.
  { marketplace: "jaringan", domain: "invol.co", label: "Involve Asia", resmi: true },
  { marketplace: "jaringan", domain: "involve.asia", label: "Involve Asia" },
  { marketplace: "jaringan", domain: "accesstrade.co.id", label: "Accesstrade" },
  { marketplace: "jaringan", domain: "accesstrade.in.th", label: "Accesstrade" },
  { marketplace: "jaringan", domain: "impact.com", label: "Impact" },
  { marketplace: "jaringan", domain: "awin1.com", label: "Awin" },
  { marketplace: "jaringan", domain: "admitad.com", label: "Admitad" },
  { marketplace: "jaringan", domain: "amzn.to", label: "Amazon Associates", resmi: true },
  { marketplace: "jaringan", domain: "amazon", label: "Amazon Associates" },
];

export const ATURAN_MARKETPLACE: Record<MarketplaceProduk, AturanMarketplace> = {
  shopee: {
    label: "Shopee",
    hashtag: ["#racunshopee"],
    instruksi:
      "Penawaran dari Shopee: boleh sebut gratis ongkir atau voucher bila relevan, jangan janji harga termurah. Hashtag khas #racunshopee boleh dipakai di platform yang mendukung hashtag.",
  },
  tokopedia: {
    label: "Tokopedia",
    hashtag: ["#Tokopedia"],
    instruksi:
      "Penawaran dari Tokopedia: tekankan keamanan belanja (barang sesuai deskripsi, perlindungan pembeli). Jangan menyinggung marketplace lain.",
  },
  tiktok: {
    label: "TikTok Shop",
    hashtag: ["#TikTokShop"],
    instruksi:
      "Penawaran dari TikTok Shop: gaya santai seperti cerita di FYP, tekankan harga promo dan keranjang kuning. Jangan janji komisi atau hasil instan.",
  },
  lazada: {
    label: "Lazada",
    hashtag: ["#Lazada"],
    instruksi:
      "Penawaran dari Lazada: sebut promo dan voucher bila relevan, jangan janji harga termurah. Jangan menyinggung marketplace lain.",
  },
  blibli: {
    label: "Blibli",
    hashtag: ["#Blibli"],
    instruksi:
      "Penawaran dari Blibli: tekankan keaslian barang dan garansi resmi bila memang ada. Jangan mengarang program cicilan.",
  },
  bukalapak: {
    label: "Bukalapak",
    hashtag: [],
    instruksi:
      "Penawaran dari Bukalapak: fokus pada harga dan ongkir bila relevan. Jangan menyinggung marketplace lain.",
  },
  jaringan: {
    label: "Jaringan afiliasi",
    hashtag: [],
    instruksi:
      "Penawaran dari jaringan afiliasi (bukan marketplace langsung): sebut manfaat produk dan siapa penjualnya bila jelas, tanpa menyebut nama jaringan atau syarat komisi.",
  },
  lainnya: {
    label: "Lainnya / tidak dikenali",
    hashtag: [],
    instruksi:
      "Penawaran dari link di luar marketplace utama: fokus pada manfaat produk, jangan sebut nama marketplace mana pun.",
  },
};

/**
 * Deteksi marketplace dari link yang ditempel user. Null kalau link kosong.
 * Pencarian pakai includes supaya subdomain/shortlink tetap terdeteksi.
 */
export interface DetailLink {
  jenis: MarketplaceProduk;
  sumber: JenisSumber;
  /** Label siap tampil: "Shopee", "Involve Asia", "Lainnya / tidak dikenali". */
  label: string;
  /** Domain yang cocok, untuk ditampilkan sebagai bukti. */
  domain: string | null;
  /** True kalau ini shortlink resmi milik marketplace/jaringan. */
  resmi: boolean;
}

function jenisDari(marketplace: MarketplaceProduk): JenisSumber {
  if (marketplace === "lainnya") return "tidak-dikenal";
  if (marketplace === "jaringan") return "jaringan";
  return "marketplace";
}

/** Deteksi lengkap: jenis sumber, label, domain, dan status shortlink resmi. */
export function deteksiLinkAfiliasi(
  url: string | null | undefined,
): DetailLink | null {
  const teks = (url ?? "").toLowerCase().trim();
  if (teks === "") return null;

  for (const pola of POLA_DOMAIN) {
    if (teks.includes(pola.domain)) {
      return {
        jenis: pola.marketplace,
        sumber: jenisDari(pola.marketplace),
        label: pola.label ?? ATURAN_MARKETPLACE[pola.marketplace].label,
        domain: pola.domain,
        resmi: Boolean(pola.resmi),
      };
    }
  }

  return {
    jenis: "lainnya",
    sumber: "tidak-dikenal",
    label: ATURAN_MARKETPLACE.lainnya.label,
    domain: null,
    resmi: false,
  };
}

export function deteksiMarketplaceLink(
  url: string | null | undefined,
): MarketplaceProduk | null {
  return deteksiLinkAfiliasi(url)?.jenis ?? null;
}

/** Label siap tampil di UI; null kalau link kosong. */
export function labelMarketplace(url: string | null | undefined): string | null {
  return deteksiLinkAfiliasi(url)?.label ?? null;
}

/**
 * Shortlink resmi (shope.ee, invol.co, vt.tiktok.com, ...) bukan pelanggaran
 * aturan "jangan pendekkan tautan". Yang dilarang adalah pemendek umum seperti
 * bit.ly karena menyembunyikan tujuan sebenarnya.
 */
export const DOMAIN_PENDEK_RESMI = POLA_DOMAIN.filter((p) => p.resmi).map((p) => p.domain);

export function linkPendekResmi(url: string | null | undefined): boolean {
  return Boolean(deteksiLinkAfiliasi(url)?.resmi);
}
