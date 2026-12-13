"use client";

/**
 * Panduan kode pelacak di halaman Antrian.
 *
 * Pengguna sering menyalin kode `at-xxxxxx` lalu tidak tahu harus diapakan.
 * Blok ini menjawab tiga hal per sumber link: di mana menempel, bentuk kolom
 * penandanya, dan satu larangan yang paling mudah dilanggar.
 *
 * Sejak aturan "semua link affiliate boleh dipakai", panduan tidak lagi hanya
 * soal Shopee: marketplace lain dan jaringan afiliasi punya kolomnya sendiri.
 * Teksnya tinggal di lib/performa/panduan-pelacakan.ts supaya bisa diuji.
 */
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { MarketplaceProduk } from "@/lib/affiliate/rules";
import {
  CATATAN_PELACAKAN_UMUM,
  PANDUAN_PER_SUMBER,
  SUMBER_PELACAKAN,
} from "@/lib/performa/panduan-pelacakan";

const chip =
  "inline-flex h-8 items-center border border-surface-border px-2 text-meta font-mono uppercase tracking-meta hover:bg-muted";

export function PanduanPelacak() {
  const [buka, setBuka] = useState(false);
  const [sumber, setSumber] = useState<MarketplaceProduk>("shopee");
  const panduan = PANDUAN_PER_SUMBER[sumber];

  return (
    <div className="border border-surface-border bg-surface px-3.5 py-2.5">
      <button
        type="button"
        onClick={() => setBuka((b) => !b)}
        aria-expanded={buka}
        className="flex w-full items-center justify-between gap-2 text-left text-meta"
      >
        <span className="font-medium">
          Cara memakai kode pelacak
          <span className="ml-2 font-normal text-muted-foreground">semua sumber link</span>
        </span>
        <span className="text-muted-foreground">{buka ? "Tutup" : "Buka"}</span>
      </button>

      {buka ? (
        <div className="mt-2 space-y-3 text-meta text-muted-foreground">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih sumber link">
            {SUMBER_PELACAKAN.map((jenis) => (
              <button
                key={jenis}
                type="button"
                aria-pressed={sumber === jenis}
                onClick={() => setSumber(jenis)}
                className={cn(chip, sumber === jenis && "border-primary text-primary")}
              >
                {PANDUAN_PER_SUMBER[jenis].label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <p>
              <span className="font-mono text-[0.7rem] uppercase tracking-meta">Tempel di</span>{" "}
              {panduan.tempat}
            </p>
            <p>
              <span className="font-mono text-[0.7rem] uppercase tracking-meta">Bentuk kolom</span>{" "}
              {panduan.format}
            </p>
            <p className="text-warning">{panduan.larangan}</p>
          </div>

          <ul className="space-y-1 border-t border-surface-border pt-2">
            {CATATAN_PELACAKAN_UMUM.map((catatan) => (
              <li key={catatan}>— {catatan}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
