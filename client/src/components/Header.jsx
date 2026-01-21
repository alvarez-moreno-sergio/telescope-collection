export default function Header() {
  return (
    <header className="max-w-[1400px] mx-auto mb-24 relative">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-6 max-w-2xl">
          <h2 className="text-6xl font-serif leading-tight">
            <span className="italic">Telescope Collection</span>
          </h2>
          <p className="text-sm font-light text-white/50 max-w-md leading-relaxed">
            A minimalist exploration of light and shadow, capturing the quiet moments in a loud world.
          </p>
        </div>

        <div className="w-64">
          <div className="relative flex items-center group">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-t-0 border-x-0 border-b border-white/10 w-full py-2 px-0 text-xs font-light tracking-widest placeholder:text-white/20 focus:ring-0 focus:border-white transition-colors outline-none"
            />
            <span className="material-symbols-outlined absolute right-0 text-white/20 text-lg group-hover:text-white/40 transition-colors">
              search
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
