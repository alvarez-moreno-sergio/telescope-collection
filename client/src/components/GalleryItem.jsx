export default function GalleryItem({ title, subtitle, image, onEdit, onDelete }) {
  return (
    <div className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-2 rounded-lg">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        ></div>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-serif">{title}</h3>
        <p className="text-white/40 text-[11px] font-light uppercase tracking-widest">{subtitle}</p>
      </div>

      {/* Edit/Delete buttons overlay */}
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {onEdit && (
          <button
            className="text-xs px-2 py-1 bg-white/20 rounded hover:bg-white/40"
            onClick={onEdit}
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            className="text-xs px-2 py-1 bg-red-500/70 rounded hover:bg-red-500/90"
            onClick={onDelete}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
