import { describe, expect, it } from "vitest";
import { gabungBawaan } from "./use-local-state";

/**
 * Regresi: "Cannot read properties of undefined (reading 'split')".
 *
 * Data lama di localStorage ditulis oleh versi aplikasi yang belum punya field
 * baru. Hook ini dulu memakai data tersimpan apa adanya, sehingga field baru
 * menjadi undefined dan pemakaian `.split()` di halaman melempar galat.
 */
describe("gabungBawaan", () => {
  const bawaan = { nama: "", naskah: "", jumlah: 3, cek: false };

  it("mengisi field baru yang tidak ada di data lama", () => {
    const lama = { nama: "Rak dapur" };
    expect(gabungBawaan(bawaan, lama)).toEqual({
      nama: "Rak dapur",
      naskah: "",
      jumlah: 3,
      cek: false,
    });
  });

  it("data tersimpan menang atas nilai bawaan", () => {
    expect(gabungBawaan(bawaan, { naskah: "baris satu", jumlah: 5 })).toMatchObject({
      naskah: "baris satu",
      jumlah: 5,
    });
  });

  it("tidak menghapus field yang tidak dikenal", () => {
    const hasil = gabungBawaan(bawaan, { tambahan: "x" }) as Record<string, unknown>;
    expect(hasil.tambahan).toBe("x");
  });

  it("memakai nilai bawaan saat data tersimpan kosong atau rusak", () => {
    expect(gabungBawaan(bawaan, undefined)).toEqual(bawaan);
    expect(gabungBawaan(bawaan, null)).toEqual(bawaan);
  });

  it("array tidak digabung jadi objek", () => {
    const daftarBawaan = [{ id: "a" }];
    const tersimpan = [{ id: "b" }, { id: "c" }];
    expect(gabungBawaan(daftarBawaan, tersimpan)).toEqual(tersimpan);
  });

  it("nilai primitif dipakai apa adanya", () => {
    expect(gabungBawaan(5, 9)).toBe(9);
    expect(gabungBawaan("a", "b")).toBe("b");
  });

  it("objek bawaan tidak berubah setelah dipanggil", () => {
    const asli = { ...bawaan };
    gabungBawaan(bawaan, { nama: "berubah" });
    expect(bawaan).toEqual(asli);
  });
});
