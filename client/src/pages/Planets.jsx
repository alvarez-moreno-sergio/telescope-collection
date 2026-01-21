import CrudGallery from "../components/CrudGallery";

const mockPlanets = [
  { id: 1, title: "Earth", subtitle: "Our Home Planet", image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg" },
  { id: 2, title: "Mars", subtitle: "The Red Planet", image: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg" },
];

export default function Planets() {
  return <CrudGallery initialItems={mockPlanets} title="Planets" />;
}
