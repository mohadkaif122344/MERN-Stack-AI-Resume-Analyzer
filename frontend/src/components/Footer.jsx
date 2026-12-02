
import { Link } from "react-router-dom";
import { Sparkles, Star } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#060a13] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-cyan-400 to-blue-600">
            <Sparkles size={19} className="text-white" />
          </div>

          <span className="text-lg font-bold text-white">
            Resume<span className="text-cyan-400">AI</span>
          </span>
        </Link>

        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} ResumeAI. All rights reserved.
        </p>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Star size={14} className="text-cyan-400" />
          Built with AI
        </div>
      </div>
    </footer>
  );
};

export default Footer;
