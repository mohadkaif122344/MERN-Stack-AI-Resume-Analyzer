import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Menu, X, ArrowUpRight, LayoutDashboard, LogOut, ChevronDown } from "lucide-react";
import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    setIsOpen(false);
    setShowDropdown(false);
    logout();
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "How it works", href: "/#how-it-works" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#080d19]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-600">
            <Sparkles size={22} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white">Resume<span className="text-cyan-400">AI</span></span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-md text-gray-400 hover:text-cyan-400 font-bold">{link.name}</a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-white hover:bg-white/5">
                <LayoutDashboard size={17} /> Dashboard
              </Link>

              <div className="relative">
                <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white cursor-pointer duration-300 hover:bg-white/7">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500 font-bold">{user.name?.charAt(0).toUpperCase()}</span>
                  {user.name?.split(" ")[0]}
                  <ChevronDown size={17} />
                </button>

                {showDropdown && (
                  <div className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-white/10 bg-[#111827] p-4 shadow-xl">
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="mt-1 text-sm text-slate-400">{user.email}</p>
                    <div className="my-4 border-t border-white/10" />
                    <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-semibold text-red-400 cursor-pointer">
                      <LogOut size={17} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="px-5 py-2.5 text-md text-gray-300 hover:text-cyan-400">Login</Link>
              <Link to="/signup" className="flex items-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-bold text-[#07111f]">
                Get Started <ArrowUpRight size={17} />
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="rounded-lg border border-white/10 p-2 text-white md:hidden">
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#080d19] px-5 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-sm text-gray-300">{link.name}</a>
            ))}
            <div className="border-t border-white/10" />

            {user ? (
              <>
                <p className="text-sm font-semibold text-white cursor-pointer">{user.name}</p>
                <p className="text-sm text-slate-400">{user.email}</p>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-sm text-white"><LayoutDashboard size={18} /> Dashboard</Link>
                <button onClick={handleLogout} className="flex items-center gap-2 text-left text-sm text-red-400"><LogOut size={18} /> Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-sm text-white hover:text-cyan-400">Login</Link>
                <Link to="/signup" onClick={() => setIsOpen(false)} className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-slate-950">Get Started <ArrowUpRight size={17} /></Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
