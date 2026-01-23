import GalleryItem from "./GalleryItem";

export default function GalleryGrid({ items, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-24">
      {items.map((item) => (
        <GalleryItem
          key={item.id}
          {...item}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </div>
  );
}