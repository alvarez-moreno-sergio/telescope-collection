import CrudGallery from "../components/CrudGallery";

const mockMessier = [
  { id: 1, title: "M1 • Crab Nebula", subtitle: "Taurus • Supernova Remnant", image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Crab_Nebula.jpg" },
  { id: 2, title: "M31 • Andromeda Galaxy", subtitle: "Andromeda • Spiral Galaxy", image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Andromeda_galaxy_(with_h-alpha).jpg" },
];

export default function MessierCatalog() {
  return <CrudGallery initialItems={mockMessier} title="Messier Objects" apiRoute={"messier"} />;
}
