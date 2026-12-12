import { PageHeader } from "@/components/page-header";
import { AlurVideo } from "@/features/video/alur-video";
import { NaskahYtCreate } from "@/features/video/naskah-ytcreate";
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
        description="Dua jalur: naskah untuk YouTube Create di HP (dengan foto wajah dan produk sebagai referensi), atau storyboard untuk Google Flow. Aplikasi hanya menyusun prompt dan memeriksa JSON — tanpa panggilan AI dan tanpa upload."
      />
      {/* Jalur HP: naskah + referensi wajah/produk, diedit di YouTube Create. */}
      <NaskahYtCreate />
      <AlurVideo />
    </div>
  );
}
