import CrudGallery from "../components/CrudGallery";

const mockSatellites = [
  { id: 1, title: "Moon", subtitle: "Earth's Satellite", image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg" },
  { id: 2, title: "Titan", subtitle: "Saturn's Moon", image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Titan_in_true_color.jpg" },
];

export default function Satellites() {
  return <CrudGallery initialItems={mockSatellites} title="Satellites" apiRoute={"satellites"} />;
}
