import { useEffect, useState, useCallback, useRef } from "react";

export default function useCrudEntity(apiRoute) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Keep a ref to latest items for cleanup
  const itemsRef = useRef([]);
  itemsRef.current = items;

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5050/api/${apiRoute}`);
      const data = await res.json();

      const withImages = await Promise.all(
        data.map(async (item) => {
          const imgRes = await fetch(
            `http://localhost:5050/api/${apiRoute}/${item.id}/image?ts=${Date.now()}`
          );
          const blob = await imgRes.blob();
          const url = URL.createObjectURL(blob);
          return { ...item, image: url };
        })
      );

      setItems(withImages);
    } catch (err) {
      console.error(`Failed to fetch ${apiRoute}:`, err);
    } finally {
      setLoading(false);
    }
  }, [apiRoute]);

  useEffect(() => {
    fetchItems();

    return () => {
      // Cleanup using the ref, not state (avoids dependency loop)
      itemsRef.current.forEach((p) => p.image && URL.revokeObjectURL(p.image));
    };
  }, [fetchItems]); // ✅ only fetchItems as dependency

  const createItem = async (formData) => {
    await fetch(`http://localhost:5050/api/${apiRoute}`, {
      method: "POST",
      body: formData,
    });
    fetchItems();
  };

  const updateItem = async (id, formData) => {
    await fetch(`http://localhost:5050/api/${apiRoute}/${id}`, {
      method: "PUT",
      body: formData,
    });
    fetchItems();
  };

  const deleteItem = async (id) => {
    await fetch(`http://localhost:5050/api/${apiRoute}/${id}`, {
      method: "DELETE",
    });
    fetchItems();
  };

  return { items, loading, createItem, updateItem, deleteItem };
}
