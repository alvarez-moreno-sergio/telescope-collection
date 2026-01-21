import GalleryGrid from "../components/GalleryGrid";
import { planets } from "../data/galleryData";

export default function Planets() {
  return (
    <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-4xl font-serif mb-8">Planets</h1>
        <GalleryGrid items={planets} />
      </div>
    </main>
  );
}
