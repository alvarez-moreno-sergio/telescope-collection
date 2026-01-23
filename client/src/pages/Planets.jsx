import { useState, useEffect } from "react";
import CrudGallery from "../components/CrudGallery";

export default function Planets() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlanets = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5050/api/planets"); // get metadata
      const data = await res.json();

      const planetsWithImages = await Promise.all(
        data.map(async (planet) => {
          const imgRes = await fetch(`http://localhost:5050/api/planets/${planet.id}/image?ts=${Date.now()}`);
          const blob = await imgRes.blob();
          const url = URL.createObjectURL(blob); // convert BLOB to displayable URL
          return { ...planet, image: url };
        })
      );

      setPlanets((prev) => {
        prev.forEach(p => URL.revokeObjectURL(p.image));
        return planetsWithImages;
      });

    } catch (err) {
      console.error("Failed to fetch planets:", err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPlanets();
  }, []);

  if (loading) return <p className="text-white p-12">Loading planets...</p>;

  return <CrudGallery
    initialItems={planets}
    title="Planets"
    apiRoute={"planets"}
    refetch={fetchPlanets}
  />;
}
