export default function Footer() {
  return (
    <footer className="max-w-[1400px] mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 pb-10">
      <div className="flex gap-12">
        {["Inquiry", "Journal", "About"].map((item) => (
          <a
            key={item}
            href="#"
            className="text-white/30 hover:text-white text-[10px] uppercase letter-spacing-widest transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-8">
        <span className="text-white/20 text-[9px] uppercase letter-spacing-widest">Social</span>
        <div className="flex gap-4 opacity-30">
          <a className="hover:text-white transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">filter_hdr</span>
          </a>
          <a className="hover:text-white transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">layers</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
