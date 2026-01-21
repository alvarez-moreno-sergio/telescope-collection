import GalleryGrid from "../components/GalleryGrid";
import { satellites } from "../data/galleryData";

export default function Satellites() {
  return (
    <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-4xl font-serif mb-8">Satellites</h1>
        <GalleryGrid items={satellites} />
      </div>
    </main>
  );
}
