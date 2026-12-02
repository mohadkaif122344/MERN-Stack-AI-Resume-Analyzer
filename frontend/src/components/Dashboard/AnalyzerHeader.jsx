import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Sparkles, History, LogOut, Home, ArrowLeft, ChevronDown } from "lucide-react";
import { AuthContext } from "../../context/AuthProvider";

const AnalyzerHeader = () => {
  const { logout, user } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const firstName = user?.name?.split(" ")[0];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d19]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
            <Sparkles size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Resume<span className="text-cyan-400">AI</span></h2>
            <p className="text-[11px] text-slate-500">Intelligent Resume Analysis</p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-1 flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold text-cyan-300">AI Workspace</span>
          </div>

          <Link to="/" className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5">
            <Home size={16} />Home
          </Link>

          <Link to="/dashboard" className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5">
            <ArrowLeft size={17} />Dashboard
          </Link>

          <Link to="/history" className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5">
            <History size={16} />History
          </Link>

          <div className="relative" onMouseEnter={() => setShowDropdown(true)} onMouseLeave={() => setShowDropdown(false)}>
            <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-cyan-400 to-blue-500 font-bold text-slate-950">{firstName?.charAt(0).toUpperCase()}</span>
              {firstName}
              <ChevronDown size={16} className={`transition-transform ${showDropdown ? "rotate-180" : ""}`} />
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-full z-50 w-64 pt-2">
                <div className="rounded-xl border border-white/10 bg-[#111827] p-3 shadow-xl">
                  <div className="border-b border-white/10 px-2 pb-3">
                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-400">{user?.email}</p>
                  </div>
                  <button onClick={async () => { await logout(); setShowDropdown(false); }} className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-400/10">
                    <LogOut size={16} />Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AnalyzerHeader;
