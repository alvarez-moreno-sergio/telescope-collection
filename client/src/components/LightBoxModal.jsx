export default function LightboxModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="max-w-[90vw] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[70vh] sm:max-h-[80vh] w-auto max-w-[90vw] rounded-lg"
        />

        <div className="mt-4 text-center">
          <h2 className="text-2xl font-serif">{item.title}</h2>
          <p className="text-white/50 text-sm uppercase tracking-widest">
            {item.subtitle}
          </p>
        </div>
      </div>

      <p className="text-white/40 text-xs mt-2">
        Tap outside to close
      </p>

      <button
        className="absolute top-6 right-6 text-white/70 hover:text-white text-xl min-h-[36px] min-w-[36px] px-3 py-2 text-xs"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}
