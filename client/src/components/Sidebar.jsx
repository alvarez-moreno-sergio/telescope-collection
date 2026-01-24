import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional icons

export default function Sidebar() {
  const location = useLocation();
  const pages = ["Overview", "Satellites", "Planets", "Messier"];
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger button - mobile only */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-white/10 rounded"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={24} />
      </button>

      {/* Overlay - mobile only */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`
          fixed top-0 left-0 h-screen w-64 bg-sidebar-dark border-r border-white/5 flex flex-col justify-between p-10 shrink-0 z-50
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:h-auto
        `}
      >
        {/* Close button - mobile only */}
        <div className="flex justify-end md:hidden mb-4">
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* Main sidebar content */}
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-16">
            <div>
              <h1 className="text-lg font-serif italic tracking-wider">ñññññññññññññ</h1>
              <p className="text-white/40 text-[10px] uppercase letter-spacing-widest mt-2">
                Telescope Collection
              </p>
            </div>

            <nav className="flex flex-col gap-4">
              {pages.map((item) => {
                const path = item === "Overview" ? "/" : `/${item.toLowerCase()}`;
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={item}
                    to={path}
                    className={`text-[11px] uppercase letter-spacing-widest transition-all ${
                      isActive ? "text-white font-medium" : "text-white/50 hover:text-white"
                    }`}
                    onClick={() => setIsOpen(false)} // close sidebar when navigating
                  >
                    {item}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-8">
            <div className="text-[9px] text-white/20 uppercase letter-spacing-widest leading-loose">
              © 2026 ñññññññññññññ<br />
              All Rights Reserved
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
