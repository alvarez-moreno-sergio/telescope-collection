export default function GalleryItem({
  title,
  subtitle,
  image,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="group relative">
      <div
        className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-2 rounded-lg cursor-zoom-in"
        onClick={onView}
      >
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-base sm:text-lg font-serif">{title}</h3>
        <p className="text-[10px] sm:text-[11px] uppercase tracking-widest">
          {subtitle}
        </p>
      </div>

      {/* Edit/Delete */}
      <div className="absolute top-2 right-2 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
        {onEdit && 
          (<button 
            className="text-xs px-2 py-1 bg-white/20 rounded hover:bg-white/40 min-h-[36px] min-w-[36px] px-3 py-2 text-xs"
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}>
              Edit
          </button>
        )}
        {onDelete && 
          (<button 
            className="text-xs px-2 py-1 bg-red-500/70 rounded hover:bg-red-500/90 min-h-[36px] min-w-[36px] px-3 py-2 text-xs"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}>
              Delete
          </button>
        )}
      </div>
    </div>
  );
}
