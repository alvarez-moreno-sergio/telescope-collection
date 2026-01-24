export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed inset-0 z-50 bg-black/50
        flex items-end sm:items-center justify-center
      "
    >
      <div
        className="
          bg-background-dark
          w-full sm:max-w-md
          rounded-t-2xl sm:rounded-lg
          p-4 sm:p-6
          max-h-[90vh] overflow-y-auto
          relative
        "
      >
        <button
          className="
            absolute top-3 right-3
            text-white/60 hover:text-white
            text-lg
          "
          onClick={onClose}
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}
