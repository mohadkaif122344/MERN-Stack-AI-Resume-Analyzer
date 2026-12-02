import { X } from "lucide-react";

const TextModal = ({ isOpen, title, content, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto whitespace-pre-wrap px-6 py-5 text-sm leading-7 text-slate-300">
          {content || "No content available."}
        </div>
      </div>
    </div>
  );
};

export default TextModal;