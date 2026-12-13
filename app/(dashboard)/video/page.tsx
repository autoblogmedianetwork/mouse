import { PageHeader } from "@/components/page-header";
// AlurVideo ditarik dari halaman (ux-flow 045): tiga pembuat prompt bertumpuk
// membuat pemula tidak tahu mulai dari mana. Komponennya tetap ada di
// features/video/alur-video.tsx bila mau dipakai ulang.
import { NaskahYtCreate } from "@/features/video/naskah-ytcreate";
import { PisahAlatVideo } from "@/features/video/pisah-alat-video";
import { wajibSesiHalaman } from "@/lib/supabase/server";
import { TabMenuOtomatis } from "@/components/tab-menu-otomatis";

export const metadata = { title: "Buat video" };

export default async function VideoPage() {
  await wajibSesiHalaman("/video");

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <TabMenuOtomatis />
      <PageHeader
        title="Buat video"
        description="Pilih alatnya dulu — ChatGPT, Google Flow, atau YouTube Create — lalu salin prompt untuk alat itu saja. Bahan produk bisa diambil dari Katalog. Aplikasi hanya menyusun prompt dan memeriksa JSON: tanpa panggilan AI dan tanpa upload."
      />
      {/* Jalur cepat: satu prompt per alat, bahan dari katalog (kanonik). */}
      <PisahAlatVideo />
      {/* Jalur lengkap terlipat: referensi wajah/produk + validasi JSON. */}
      <details className="border border-surface-border bg-surface px-3.5 py-2.5">
        <summary className="cursor-pointer text-meta font-medium">
          Butuh kontrol lebih? Naskah per adegan + referensi wajah/produk
        </summary>
        <div className="mt-3">
          <NaskahYtCreate />
        </div>
      </details>
    </div>
  );
}
