"use client";

/**
 * Naskah video untuk YouTube Create (fitur "tombol prompt YT Create").
 *
 * Mengikuti pola halaman Buat Video yang sudah ada: aplikasi TIDAK memanggil AI.
 * Ia menyusun prompt, kamu tempel ke ChatGPT, lalu tempel balik JSON-nya dan
 * aplikasi memeriksa bentuknya. Nol biaya kredit, tetap jalan walau provider
 * AI sedang mati.
 *
 * Foto wajah dan foto produk disebut sebagai bahan referensi: adegan yang
 * memakai referensi ditandai "dibuat AI", adegan yang mengklaim pengalaman
 * pribadi wajib "rekam sendiri".
 */
import { useMemo, useState } from "react";
import { Card } from "@/components/card";
import { cn } from "@/lib/utils";
import {
  buildNaskahYtCreatePrompt,
  DURASI_MAKS,
  DURASI_MIN,
} from "@/lib/ai/prompts/naskah-video-ytcreate.v2";
import {
  hitungSumber,
  periksaNaskahYtCreate,
  teksAdegan,
  type NaskahYtCreate,
} from "@/lib/video/skema-ytcreate";

const inputCls =
  "w-full border border-surface-border bg-surface px-3 py-2 text-badan outline-none focus:border-primary";
const btnUtama =
  "inline-flex h-11 items-center bg-primary px-4 text-badan font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50 sm:h-9";
const btnHantu =
  "inline-flex h-11 items-center border border-surface-border px-3 text-meta font-medium hover:bg-muted disabled:opacity-50 sm:h-9";

function TombolSalin({ teks, label = "Salin" }: { teks: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "gagal">("idle");
  return (
    <button
      type="button"
      onClick={() => {
        void (async () => {
          try {
            await navigator.clipboard.writeText(teks);
            setStatus("ok");
          } catch {
            setStatus("gagal");
          }
          setTimeout(() => setStatus("idle"), 2000);
        })();
      }}
      className={btnHantu}
    >
      {status === "ok" ? "Tersalin" : status === "gagal" ? "Salin manual" : label}
    </button>
  );
}

export function NaskahYtCreate() {
  const [produk, setProduk] = useState("");
  const [harga, setHarga] = useState("");
  const [masalah, setMasalah] = useState("");
  const [kelebihan, setKelebihan] = useState("");
  const [durasi, setDurasi] = useState(40);
  const [adaWajah, setAdaWajah] = useState(true);
  const [catatanWajah, setCatatanWajah] = useState("");
  const [fotoProduk, setFotoProduk] = useState(2);

  const [prompt, setPrompt] = useState("");
  const [jawaban, setJawaban] = useState("");
  const [naskah, setNaskah] = useState<NaskahYtCreate | null>(null);
  const [galat, setGalat] = useState("");
  const [selesai, setSelesai] = useState<Set<number>>(new Set());

  const sumber = useMemo(() => (naskah ? hitungSumber(naskah) : null), [naskah]);

  const susunPrompt = () => {
    if (produk.trim().length < 3) {
      setGalat("Isi nama produk minimal 3 huruf.");
      return;
    }
    setGalat("");
    setNaskah(null);
    setSelesai(new Set());
    setPrompt(
      buildNaskahYtCreatePrompt({
        produk: produk.trim(),
        harga: harga.trim() || undefined,
        masalah: masalah.trim() || undefined,
        kelebihan: kelebihan.trim() || undefined,
        durasiTarget: durasi,
        wajah: { ada: adaWajah, catatan: catatanWajah.trim() || undefined },
        jumlahFotoProduk: fotoProduk,
      }),
    );
  };

  const periksa = () => {
    const hasil = periksaNaskahYtCreate(jawaban);
    if (!hasil.ok) {
      setNaskah(null);
      setGalat(hasil.pesan);
      return;
    }
    setGalat("");
    setNaskah(hasil.data);
    setSelesai(new Set());
  };

  const semuaTeks = naskah
    ? [
        `Judul: ${naskah.judul}`,
        `Durasi: ${naskah.durasi_detik} detik`,
        "",
        ...naskah.adegan.map((a, i) => teksAdegan(a, i)),
      ].join("\n\n")
    : "";

  return (
    <Card>
      <h2 className="text-isi font-semibold">Naskah video untuk YouTube Create</h2>
      <p className="mt-1 text-badan text-muted-foreground">
        Aplikasi menyusun prompt; naskahnya dibuat ChatGPT, videonya di YouTube Create di HP. Isi
        bahan referensi di bawah — foto wajahmu dan foto produk — supaya adegannya nyambung dengan
        yang benar-benar kamu punya.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-meta font-medium sm:col-span-2">
          Nama produk
          <input
            value={produk}
            onChange={(e) => setProduk(e.target.value)}
            placeholder="Tumbler stainless 750 ml"
            className={cn(inputCls, "mt-1")}
          />
        </label>

        <label className="block text-meta font-medium">
          Harga (boleh kosong)
          <input
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="185000"
            className={cn(inputCls, "mt-1")}
          />
        </label>

        <label className="block text-meta font-medium">
          Durasi target: {durasi} detik
          <input
            type="range"
            min={DURASI_MIN}
            max={DURASI_MAKS}
            step={1}
            value={durasi}
            onChange={(e) => setDurasi(Number(e.target.value))}
            className="mt-3 w-full"
          />
          <span className="mt-1 block text-muted-foreground">
            Maksimal 60 detik — Auto-Captions YouTube Create tidak jalan di atas itu.
          </span>
        </label>

        <label className="block text-meta font-medium">
          Masalah pembeli yang dijawab
          <input
            value={masalah}
            onChange={(e) => setMasalah(e.target.value)}
            placeholder="Kopi tumpah di tas tiap pagi"
            className={cn(inputCls, "mt-1")}
          />
        </label>

        <label className="block text-meta font-medium">
          Kelebihan nyata produk
          <input
            value={kelebihan}
            onChange={(e) => setKelebihan(e.target.value)}
            placeholder="Tutup kunci, tahan panas 12 jam"
            className={cn(inputCls, "mt-1")}
          />
        </label>

        <div className="sm:col-span-2 border border-surface-border p-3">
          <p className="text-meta uppercase tracking-badge text-muted-foreground">
            Bahan referensi gambar
          </p>

          <label className="mt-2 flex items-start gap-2 text-meta">
            <input
              type="checkbox"
              checked={adaWajah}
              onChange={(e) => setAdaWajah(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              Saya akan mengunggah <strong>foto wajah saya</strong> sebagai referensi
            </span>
          </label>

          {adaWajah ? (
            <label className="mt-2 block text-meta font-medium">
              Penampilan yang wajib konsisten
              <input
                value={catatanWajah}
                onChange={(e) => setCatatanWajah(e.target.value)}
                placeholder="Kemeja biru, latar dinding putih, rambut pendek"
                className={cn(inputCls, "mt-1")}
              />
            </label>
          ) : null}

          <label className="mt-3 block text-meta font-medium">
            Jumlah foto produk referensi
            <input
              type="number"
              min={0}
              max={6}
              value={fotoProduk}
              onChange={(e) => setFotoProduk(Number(e.target.value) || 0)}
              className={cn(inputCls, "mt-1")}
            />
          </label>

          <p className="mt-2 text-meta text-muted-foreground">
            Adegan yang mengklaim pengalaman pribadi (&ldquo;aku pakai dua bulan&rdquo;) tetap harus
            rekaman sendiri. Adegan AI hanya untuk ilustrasi dan b-roll.
          </p>
        </div>
      </div>

      <button type="button" onClick={susunPrompt} className={cn(btnUtama, "mt-4")}>
        Susun prompt YouTube Create
      </button>

      {galat ? (
        <p className="mt-3 text-badan text-status-failed" aria-live="polite">
          {galat}
        </p>
      ) : null}

      {prompt ? (
        <div className="mt-4 space-y-2 border-t border-surface-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-meta font-medium">1. Salin prompt ini ke ChatGPT</p>
            <TombolSalin teks={prompt} label="Salin prompt" />
          </div>
          <textarea
            readOnly
            value={prompt}
            rows={8}
            className={cn(inputCls, "resize-y font-mono text-meta")}
            aria-label="Prompt YouTube Create"
          />

          <label className="mt-3 block text-meta font-medium">
            2. Tempel JSON jawabannya di sini
            <textarea
              value={jawaban}
              onChange={(e) => setJawaban(e.target.value)}
              rows={6}
              placeholder='{ "judul": "...", "adegan": [ ... ] }'
              className={cn(inputCls, "mt-1 resize-y font-mono text-meta")}
            />
          </label>
          <button type="button" onClick={periksa} className={btnUtama}>
            Periksa naskah
          </button>
        </div>
      ) : null}

      {naskah && sumber ? (
        <div className="mt-4 space-y-4 border-t border-surface-border pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-isi font-semibold">{naskah.judul}</p>
              <p className="text-meta text-muted-foreground">
                {naskah.durasi_detik} detik · {sumber.rekam} adegan direkam · {sumber.ai} adegan AI
              </p>
            </div>
            <TombolSalin teks={semuaTeks} label="Salin semua adegan" />
          </div>

          <p className="text-meta text-muted-foreground">{naskah.deskripsi}</p>

          <ol className="space-y-3">
            {naskah.adegan.map((a, i) => (
              <li
                key={`${a.mulai}-${i}`}
                className={cn(
                  "border p-3",
                  selesai.has(i) ? "border-status-ready/50 bg-status-ready/5" : "border-surface-border",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-meta font-medium">
                    <input
                      type="checkbox"
                      checked={selesai.has(i)}
                      onChange={(e) => {
                        setSelesai((lama) => {
                          const baru = new Set(lama);
                          if (e.target.checked) baru.add(i);
                          else baru.delete(i);
                          return baru;
                        });
                      }}
                    />
                    Adegan {i + 1}
                    <span className="font-normal text-muted-foreground">
                      {a.mulai}–{a.selesai} detik
                    </span>
                  </label>
                  <span
                    className={cn(
                      "border px-1.5 py-0.5 text-meta font-medium",
                      a.sumber === "ai"
                        ? "border-warning/50 text-warning"
                        : "border-surface-border text-muted-foreground",
                    )}
                  >
                    {a.sumber === "ai" ? "Dibuat AI" : "Rekam sendiri"}
                  </span>
                </div>

                <dl className="mt-2 space-y-1 text-meta">
                  <div>
                    <dt className="inline font-medium">Kamera: </dt>
                    <dd className="inline">{a.kamera}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium">Ucapkan: </dt>
                    <dd className="inline">{a.ucapan || "(tanpa ucapan)"}</dd>
                  </div>
                  {a.teks_layar ? (
                    <div>
                      <dt className="inline font-medium">Teks layar: </dt>
                      <dd className="inline">{a.teks_layar}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="inline font-medium">Kerjakan: </dt>
                    <dd className="inline">{a.rekam}</dd>
                  </div>
                </dl>

                {a.sumber === "ai" && a.prompt_ai ? (
                  <div className="mt-2 border border-warning/40 bg-warning/10 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-meta font-medium">Prompt untuk YouTube Create</p>
                      <TombolSalin teks={a.prompt_ai} label="Salin" />
                    </div>
                    <p className="mt-1 text-meta">{a.prompt_ai}</p>
                    {a.referensi?.length ? (
                      <p className="mt-1 text-meta text-muted-foreground">
                        Referensi: {a.referensi.join(", ")}
                      </p>
                    ) : null}
                    {a.negatif ? (
                      <p className="mt-1 text-meta text-muted-foreground">Hindari: {a.negatif}</p>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="grid gap-3 sm:grid-cols-2">
            {naskah.broll?.length ? (
              <div className="border border-surface-border p-3">
                <p className="text-meta uppercase tracking-badge text-muted-foreground">B-roll</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-meta">
                  {naskah.broll.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="border border-surface-border p-3">
              <p className="text-meta uppercase tracking-badge text-muted-foreground">Teks utama</p>
              <ul className="mt-1 space-y-1 text-meta">
                {naskah.captions.baris_penting.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="mt-2 text-meta text-muted-foreground">{naskah.captions.gaya}</p>
            </div>

            {naskah.audio ? (
              <div className="border border-surface-border p-3">
                <p className="text-meta uppercase tracking-badge text-muted-foreground">Audio</p>
                <p className="mt-1 text-meta">{naskah.audio.musik}</p>
                <p className="text-meta text-muted-foreground">Beat: {naskah.audio.beat}</p>
                {naskah.audio.sfx?.length ? (
                  <p className="text-meta text-muted-foreground">
                    Efek: {naskah.audio.sfx.join(", ")}
                  </p>
                ) : null}
              </div>
            ) : null}

            {naskah.ekspor ? (
              <div className="border border-surface-border p-3">
                <p className="text-meta uppercase tracking-badge text-muted-foreground">Ekspor</p>
                <p className="mt-1 text-meta">
                  {naskah.ekspor.rasio} · {naskah.ekspor.resolusi} · {naskah.ekspor.fps} fps
                </p>
                {naskah.ekspor.catatan ? (
                  <p className="text-meta text-muted-foreground">{naskah.ekspor.catatan}</p>
                ) : null}
              </div>
            ) : null}
          </div>

          <p className="text-meta text-muted-foreground">
            Satu berkas 9:16 ini bisa dipakai ulang di Shorts, Reels, Facebook, TikTok, dan Shopee
            Video. Dua hal yang sering merusak: musik dari pustaka YouTube Create hanya dijanjikan
            bebas royalti untuk YouTube (di platform lain pakai audio platform itu sendiri), dan
            jangan menaruh teks di 120 px sisi kanan karena tertutup tombol like/komentar.
          </p>

          {naskah.hook_alternatif?.length ? (
            <div>
              <p className="text-meta font-medium">Pembuka lain untuk diuji</p>
              <ul className="mt-1 space-y-1 text-meta text-muted-foreground">
                {naskah.hook_alternatif.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
