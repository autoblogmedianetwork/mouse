import { PageHeader } from "@/components/page-header";
import { AlurVideo } from "@/features/video/alur-video";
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
      {/* Jalur cepat: satu prompt per alat, bahan dari katalog. */}
      <PisahAlatVideo />
      {/* Jalur lengkap: naskah + referensi wajah/produk, diedit di YouTube Create. */}
      <NaskahYtCreate />
      <AlurVideo />
    </div>
  );
}
