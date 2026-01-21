import GalleryGrid from "../components/GalleryGrid";
import { messier } from "../data/galleryData";

export default function MessierCatalog() {
  return (
    <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-4xl font-serif mb-8">Messier Catalog</h1>
        <GalleryGrid items={messier} />
      </div>
    </main>
  );
}
