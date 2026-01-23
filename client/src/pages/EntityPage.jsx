import CrudGallery from "../components/CrudGallery";
import useCrudEntity from "../hooks/useCrudEntity";

export default function EntityPage({ title, apiRoute }) {
  const {
    items,
    loading,
    createItem,
    updateItem,
    deleteItem,
  } = useCrudEntity(apiRoute);

  if (loading) {
    return <p className="p-12 text-white/60">Loading {title}...</p>;
  }

  return (
    <CrudGallery
      title={title}
      items={items}
      onCreate={createItem}
      onUpdate={updateItem}
      onDelete={deleteItem}
    />
  );
}
