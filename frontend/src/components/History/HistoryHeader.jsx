import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sparkles, LayoutDashboard, FileClock, Plus, Menu, X } from "lucide-react";

const HistoryHeader = ({ total }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "History", href: "/history", icon: FileClock },
  ];

  const navItems = (mobile = false) =>
    navLinks.map(({ name, href, icon: Icon }) => (
      <NavLink
        key={name}
        to={href}
        onClick={() => setMenuOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            isActive ? "bg-cyan-400/10 text-cyan-400" : "text-slate-400 hover:bg-white/5 hover:text-white"
          }`
        }
      >
        <Icon size={mobile ? 18 : 17} />
        {name}
      </NavLink>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d19]/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
            <Sparkles size={21} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">Resume<span className="text-cyan-400">AI</span></h2>
            <p className="text-[11px] text-slate-500">Intelligent Resume Analysis</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">{navItems()}</nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
            <FileClock size={20} className="text-cyan-400" />
            <div>
              <p className="text-[10px] uppercase text-slate-500">Total Records</p>
              <p className="text-sm font-bold text-white">{total ?? 0}</p>
            </div>
          </div>
          <Link to="/analyzer" className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300">
            <Plus size={17} /> New Analysis
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080d19] px-5 py-5 md:hidden">
          <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
            <div>
              <p className="text-xs text-slate-500">Total Records</p>
              <p className="mt-1 text-xl font-bold text-white">{total ?? 0}</p>
            </div>
            <FileClock size={22} className="text-cyan-400" />
          </div>
          <nav className="flex flex-col gap-2">
            {navItems(true)}
            <Link to="/analyzer" onClick={() => setMenuOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">
              <Plus size={18} /> New Analysis
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default HistoryHeader;
