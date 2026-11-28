import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Penjaga token warna.
 *
 * Kelas seperti `text-destructive` pernah dipakai di lima tempat padahal token
 * `--destructive` tidak pernah didefinisikan di `app/globals.css`. Tailwind tidak
 * membuat CSS untuk kelas yang tokennya tidak ada, jadi teks galat tampil dengan
 * warna biasa — pengguna tidak melihat ada yang salah. Aturan ini menangkap
 * kelas warna yang tidak punya token.
 */
const AKAR = process.cwd();
const TERLARANG = ["destructive"];

function berkasTsx(dir: string, keluar: string[] = []): string[] {
  for (const nama of readdirSync(dir)) {
    if (["node_modules", ".next", ".git"].includes(nama)) continue;
    const jalur = join(dir, nama);
    if (statSync(jalur).isDirectory()) berkasTsx(jalur, keluar);
    else if (nama.endsWith(".tsx")) keluar.push(jalur);
  }
  return keluar;
}

describe("token warna", () => {
  it("tidak memakai kelas warna yang tokennya tidak ada", () => {
    const pelanggaran: string[] = [];
    for (const dir of ["app", "features", "components"]) {
      for (const berkas of berkasTsx(join(AKAR, dir))) {
        const isi = readFileSync(berkas, "utf8");
        for (const kata of TERLARANG) {
          const pola = new RegExp(`\\b(?:text|bg|border|ring|fill|stroke)-${kata}\\b`);
          if (pola.test(isi)) {
            pelanggaran.push(berkas.replace(AKAR + "\\", ""));
          }
        }
      }
    }
    expect(
      pelanggaran,
      `kelas warna tanpa token (pakai text-status-failed / border-status-failed):\n${pelanggaran.join("\n")}`,
    ).toEqual([]);
  });
});
