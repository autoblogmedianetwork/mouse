"use client";

/**
 * Prompt video, dipisah per alat: ChatGPT → Google Flow → YouTube Create.
 *
 * Kenapa ada: sebelumnya prompt ChatGPT, prompt Flow, dan prompt YouTube Create
 * bercampur di satu halaman panjang, jadi tidak jelas bagian mana yang harus
 * ditempel ke alat mana. Di sini setiap alat punya satu kartu sendiri.
 *
 * Bahan produk bisa diambil dari Katalog (tidak mengetik ulang) atau diisi
 * manual kalau produknya belum tersimpan.
 *
 * Tanpa panggilan AI. Sama seperti jalur video lain: aplikasi hanya menyusun
 * teks, kamu yang menempel.
 */
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/card";
import { cn } from "@/lib/utils";
import { type ProdukRingkas } from "@/lib/produk/store";
import { muatProdukDuaRak, produkDrafAktif } from "@/lib/produk/dua-rak";
import {
  ALAT_VIDEO,
  BATAS_KARAKTER_YT_CREATE,
  DURASI_MAKS,
  DURASI_MIN,
  LABEL_ALAT,
  URUTAN_ALAT,
  bahanDariProduk,
  produkBisaDipilih,
  susunPromptAlat,
  type AlatVideo,
  type BahanAlatVideo,
} from "@/lib/video/prompt-per-alat";

const inputCls =
  "w-full border border-surface-border bg-surface px-3 py-2 text-badan outline-none focus:border-primary";
const labelCls = "mb-1 block text-meta font-mono uppercase tracking-meta text-muted-foreground";
const btnUtama =
  "inline-flex h-11 items-center bg-primary px-4 text-badan font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50 sm:h-9";
const btnHantu =
  "inline-flex h-11 items-center border border-surface-border px-3 text-meta font-medium hover:bg-muted disabled:opacity-50 sm:h-9";

function TombolSalin({ teks, label = "Salin prompt" }: { teks: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "gagal">("idle");
  return (
    <button
      type="button"
      className={btnHantu}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(teks);
          setStatus("ok");
        } catch {
          setStatus("gagal");
        }
        setTimeout(() => setStatus("idle"), 2000);
      }}
    >
      {status === "ok" ? "Tersalin" : status === "gagal" ? "Gagal menyalin" : label}
    </button>
  );
}

export function PisahAlatVideo() {
  const [daftarProduk, setDaftarProduk] = useState<ProdukRingkas[]>([]);
  const [idTerpilih, setIdTerpilih] = useState<string>("");
  const [idDraf, setIdDraf] = useState<string>("");
  const [mode, setMode] = useState<"katalog" | "manual">("katalog");
  const [alat, setAlat] = useState<AlatVideo>("chatgpt");

  const [produk, setProduk] = useState("");
  const [harga, setHarga] = useState("");
  const [masalah, setMasalah] = useState("");
  const [kelebihan, setKelebihan] = useState("");
  const [durasi, setDurasi] = useState(35);
  const [adaWajah, setAdaWajah] = useState(true);
  const [jumlahFoto, setJumlahFoto] = useState(2);

  useEffect(() => {
    // Dua rak (ux-flow STORY-015): produk draf aktif + katalog, draf lebih dulu.
    const tersedia = produkBisaDipilih(muatProdukDuaRak());
    setDaftarProduk(tersedia);
    setIdDraf(produkDrafAktif()?.id ?? "");
    if (tersedia.length === 0) setMode("manual");
  }, []);

  const pilihProduk = (id: string) => {
    setIdTerpilih(id);
    const produk2 = daftarProduk.find((p) => p.id === id);
    if (!produk2) return;
    const bahan = bahanDariProduk(produk2, { durasiTarget: durasi });
    setProduk(bahan.produk);
    setHarga(bahan.harga ?? "");
    setKelebihan(bahan.kelebihan ?? "");
  };

  const bahan: BahanAlatVideo = useMemo(
    () => ({
      produk,
      harga: harga || undefined,
      masalah: masalah || undefined,
      kelebihan: kelebihan || undefined,
      durasiTarget: durasi,
      adaFotoWajah: adaWajah,
      jumlahFotoProduk: jumlahFoto,
    }),
    [produk, harga, masalah, kelebihan, durasi, adaWajah, jumlahFoto],
  );

  const prompt = useMemo(() => susunPromptAlat(alat, bahan), [alat, bahan]);
  const panjang = prompt.teks.length;
  const kenaBatas = alat === "ytcreate";
  const mepet = kenaBatas && panjang > BATAS_KARAKTER_YT_CREATE - 60;

  return (
    <Card>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-isi font-semibold">Prompt per alat</h2>
        <p className="text-meta text-muted-foreground">
          Urutan kerja: {URUTAN_ALAT.chatgpt} ChatGPT, {URUTAN_ALAT.flow} Flow,{" "}
          {URUTAN_ALAT.ytcreate} YouTube Create
        </p>
      </div>
      <p className="mt-1 text-badan text-muted-foreground">
        Pilih alatnya, salin satu prompt, tempel di alat itu. Bahan produk bisa diambil dari
        Katalog supaya tidak mengetik ulang.
      </p>

      {/* ------------------------------- bahan produk ------------------------------- */}
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Sumber bahan produk">
        <button
          type="button"
          className={cn(btnHantu, mode === "katalog" && "border-primary text-primary")}
          onClick={() => setMode("katalog")}
          disabled={daftarProduk.length === 0}
          aria-pressed={mode === "katalog"}
        >
          Pilih dari Katalog
        </button>
        <button
          type="button"
          className={cn(btnHantu, mode === "manual" && "border-primary text-primary")}
          onClick={() => setMode("manual")}
          aria-pressed={mode === "manual"}
        >
          Isi manual
        </button>
      </div>

      {mode === "katalog" && daftarProduk.length > 0 ? (
        <div className="mt-3">
          <label className={labelCls} htmlFor="pilih-produk-video">
            Produk tersimpan ({daftarProduk.length})
          </label>
          <select
            id="pilih-produk-video"
            className={inputCls}
            value={idTerpilih}
            onChange={(e) => pilihProduk(e.target.value)}
          >
            <option value="">— pilih produk —</option>
            {daftarProduk.map((p) => {
              const nama = p.nama || p.nama_internal || "Tanpa nama";
              return (
                <option key={p.id} value={p.id}>
                  {nama}
                  {p.harga ? ` — ${p.harga}` : ""}
                  {p.nama_toko ? ` (${p.nama_toko})` : ""}
                  {p.id === idDraf ? " — dari draf, belum di katalog" : ""}
                </option>
              );
            })}
          </select>
          {idTerpilih ? (
            <p className="mt-1 text-meta text-muted-foreground">
              Terisi otomatis dari katalog atau draf. Kolom di bawah masih bisa kamu ubah.
            </p>
          ) : null}
        </div>
      ) : (
        <p className="mt-3 text-meta text-muted-foreground">
          Katalog masih kosong. Isi manual di bawah, atau tambah produk dulu di Katalog.
        </p>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="video-produk">
            Produk
          </label>
          <input
            id="video-produk"
            className={inputCls}
            value={produk}
            onChange={(e) => setProduk(e.target.value)}
            placeholder="Nama produk apa adanya"
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="video-harga">
            Harga (boleh kosong)
          </label>
          <input
            id="video-harga"
            className={inputCls}
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="Rp 89.000"
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="video-masalah">
            Masalah pembeli
          </label>
          <input
            id="video-masalah"
            className={inputCls}
            value={masalah}
            onChange={(e) => setMasalah(e.target.value)}
            placeholder="Piring menumpuk di meja"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="video-kelebihan">
            Kelebihan nyata
          </label>
          <input
            id="video-kelebihan"
            className={inputCls}
            value={kelebihan}
            onChange={(e) => setKelebihan(e.target.value)}
            placeholder="Yang benar-benar kamu tahu dari produknya"
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="video-durasi">
            Durasi target (detik)
          </label>
          <input
            id="video-durasi"
            type="number"
            min={DURASI_MIN}
            max={DURASI_MAKS}
            className={inputCls}
            value={durasi}
            onChange={(e) => setDurasi(Number(e.target.value))}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="video-foto">
            Jumlah foto produk
          </label>
          <input
            id="video-foto"
            type="number"
            min={0}
            max={6}
            className={inputCls}
            value={jumlahFoto}
            onChange={(e) => setJumlahFoto(Number(e.target.value))}
          />
        </div>
        <label className="flex items-center gap-2 text-badan sm:col-span-2">
          <input
            type="checkbox"
            checked={adaWajah}
            onChange={(e) => setAdaWajah(e.target.checked)}
            className="size-4 border border-surface-border"
          />
          Ada foto wajah sendiri untuk referensi
        </label>
      </div>

      {/* --------------------------------- alat ---------------------------------- */}
      <div className="mt-5 border-t border-surface-border pt-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Alat tujuan prompt">
          {ALAT_VIDEO.map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={alat === a}
              className={cn(btnHantu, alat === a && "border-primary text-primary")}
              onClick={() => setAlat(a)}
            >
              <span className="mr-2 font-mono text-meta text-muted-foreground">
                {URUTAN_ALAT[a]}
              </span>
              {LABEL_ALAT[a]}
            </button>
          ))}
        </div>

        <div className="mt-3">
          <p className="text-badan font-medium">{prompt.untuk}</p>
          <p className="mt-1 text-meta text-muted-foreground">Tempel di: {prompt.tempel}</p>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-meta",
              mepet ? "text-status-failed" : "text-muted-foreground",
            )}
          >
            {kenaBatas
              ? `${panjang} / ${BATAS_KARAKTER_YT_CREATE} karakter`
              : `${panjang} karakter`}
          </span>
          <TombolSalin teks={prompt.teks} />
        </div>

        <pre className="mt-2 max-h-80 overflow-auto border border-surface-border bg-muted/40 p-3 font-mono text-meta whitespace-pre-wrap">
          {prompt.teks}
        </pre>

        {prompt.catatan.length > 0 ? (
          <ul className="mt-3 space-y-1">
            {prompt.catatan.map((c) => (
              <li key={c} className="text-meta text-muted-foreground">
                — {c}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Card>
  );
}
