"use client";

/**
 * Small localStorage-backed state hook shared by all M3 pages.
 * SSR-safe: renders the fallback first, hydrates after mount, persists on set.
 */
import { useCallback, useEffect, useRef, useState } from "react";

function objekBiasa(nilai: unknown): nilai is Record<string, unknown> {
  return typeof nilai === "object" && nilai !== null && !Array.isArray(nilai);
}

/**
 * Gabungkan data tersimpan di atas nilai bawaan.
 *
 * Kenapa perlu: data lama di localStorage ditulis oleh versi aplikasi yang
 * belum punya field baru. Tanpa penggabungan, field baru menjadi `undefined`
 * dan pemakaian seperti `teks.split("\n")` langsung melempar galat
 * "Cannot read properties of undefined (reading 'split')".
 *
 * Hanya berlaku untuk objek biasa; array dan nilai primitif dipakai apa adanya
 * supaya daftar tersimpan tidak berubah bentuk.
 */
export function gabungBawaan<T>(bawaan: T, tersimpan: unknown): T {
  if (!objekBiasa(bawaan) || !objekBiasa(tersimpan)) {
    const kosong = tersimpan === undefined || tersimpan === null;
    return kosong ? bawaan : (tersimpan as T);
  }

  const hasil: Record<string, unknown> = { ...bawaan };
  for (const [kunci, nilai] of Object.entries(tersimpan)) {
    hasil[kunci] = nilai;
  }
  return hasil as T;
}

export function useLocalState<T>(key: string, fallback: T): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(fallback);
  const loadedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw) as unknown;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrasi localStorage harus terjadi setelah mount agar sama dengan snapshot SSR
        setValue(gabungBawaan(fallback, parsed));
      }
    } catch {
      // corrupt data: keep fallback
    }
    loadedRef.current = true;
  }, [key]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // ignore quota errors
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, set];
}
