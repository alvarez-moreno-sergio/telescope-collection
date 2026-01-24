import GalleryItem from "./GalleryItem";

export default function GalleryGrid({ items, onView, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 lg:gap-x-16 lg:gap-y-24">
      {items.map((item) => (
        <GalleryItem
          key={item.id}
          {...item}
          onView={() => onView(item)}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </div>
  );
}