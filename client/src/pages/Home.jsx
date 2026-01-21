import Sidebar from "../components/Sidebar";
import GalleryItem from "../components/GalleryItem";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-24">
          <GalleryItem
            title="Alpine Serenity"
            subtitle="Swiss Alps • 2023"
            image="https://lh3.googleusercontent.com/..."
          />
        </section>
      </main>
    </div>
  );
}