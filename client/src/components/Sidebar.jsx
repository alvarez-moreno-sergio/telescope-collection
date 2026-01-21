import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const pages = ["Overview", "Satellites", "Planets", "Messier"];

  return (
    <aside className="w-64 h-screen sticky top-0 bg-sidebar-dark border-r border-white/5 flex flex-col justify-between p-10 shrink-0">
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
    </aside>
  );
}
