import { useState } from "react";
import { CalendarDays, FileText, BriefcaseBusiness, Trash2, Eye, CheckCircle2, XCircle, Sparkles, Target, Copy, Award } from "lucide-react";

const HistoryCard = ({ analysis, index, total, onView, onDelete, deleting }) => {
  const result = analysis.analysisResult || {};
  const overallScore = Math.min(10, Math.max(0, Number(result.overallScore) || 0));
  const atsScore = Math.min(100, Math.max(0, Number(result.atsMatchScore) || 0));
  const correctedResume = result.correctedResume || "";
  const [copied, setCopied] = useState(false);

  const getPreview = (text, limit = 150) => {
    const cleaned = text?.replace(/\s+/g, " ").trim() || "";
    return cleaned.length > limit ? `${cleaned.slice(0, limit)}...` : cleaned || "No content available.";
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(correctedResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log(error);
    }
  };

  const resumeTitle = analysis.resumeLabel || analysis.originalFileName || `Resume Analysis #${total - index}`;
  const jobTitle = analysis.jobLabel || "No Job Label";

  const renderList = (items, color, empty) => (
    <ul className="mt-4 space-y-3">
      {items?.length ? items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
          <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${color}`} />
          {item}
        </li>
      )) : <p className="text-sm text-slate-500">{empty}</p>}
    </ul>
  );

  const renderKeywords = (items, color, empty) => (
    <div className="mt-4 flex flex-wrap gap-2">
      {items?.length ? items.map((item, i) => (
        <span key={i} className={`rounded-full border px-3 py-1.5 text-xs ${color}`}>{item}</span>
      )) : <p className="text-sm text-slate-500">{empty}</p>}
    </div>
  );

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-lg transition hover:border-cyan-400/30">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">Analysis #{total - index}</span>
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <CalendarDays size={14} />
                {analysis.createdAt ? new Date(analysis.createdAt).toLocaleDateString() : "Date unavailable"}
              </span>
            </div>
            <h2 className="mt-4 break-all text-xl font-bold text-white">{resumeTitle}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-500">
                <Award size={14} /> Resume Score
              </p>
              <p className="mt-1 text-xl font-bold text-cyan-300">{overallScore}/10</p>
              <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full rounded-full bg-cyan-400" style={{ width: `${overallScore * 10}%` }} />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-3">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <svg className="h-14 w-14 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#334155" strokeWidth="9" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#34d399" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${atsScore * 2.64} 264`} />
                </svg>
                <span className="absolute text-sm font-bold text-emerald-400">{atsScore}%</span>
              </div>
              <p className="max-w-20 text-xs font-semibold text-slate-200">ATS Readiness Score</p>
            </div>

            <button onClick={() => onDelete(analysis._id)} disabled={deleting}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50">
              <Trash2 size={16} /> {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
            <div className="flex items-center gap-2 text-cyan-300">
              <FileText size={17} />
              <h3 className="text-xs font-bold uppercase tracking-wider">Resume</h3>
            </div>
            <h4 className="mt-4 break-all font-semibold text-white">{resumeTitle}</h4>
            <p className="mt-2 text-sm leading-6 text-slate-400">{getPreview(analysis.resumeText)}</p>
            {analysis.resumeText && (
              <button onClick={() => onView("Full Resume", analysis.resumeText)}
                className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-bold text-cyan-300 hover:text-cyan-200">
                <Eye size={14} /> View Full Resume
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
            <div className="flex items-center gap-2 text-purple-300">
              <BriefcaseBusiness size={17} />
              <h3 className="text-xs font-bold uppercase tracking-wider">Job Description</h3>
            </div>
            <h4 className="mt-4 break-all font-semibold text-white">{jobTitle}</h4>
            <p className="mt-2 text-sm leading-6 text-slate-400">{getPreview(analysis.jobDescription)}</p>
            {analysis.jobDescription && (
              <button onClick={() => onView("Full Job Description", analysis.jobDescription)}
                className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-bold text-purple-300 hover:text-purple-200">
                <Eye size={14} /> View Full Description
              </button>
            )}
          </div>
        </div>

        {correctedResume && (
          <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-cyan-300">
                <Sparkles size={18} />
                <div>
                  <h3 className="text-sm font-bold text-white">AI Corrected Resume</h3>
                  <p className="text-xs text-slate-400">Improved resume preview</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => onView("AI Corrected Resume", correctedResume)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300">
                  <Eye size={14} /> View Details
                </button>
                <button onClick={handleCopy}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10">
                  {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">{getPreview(correctedResume, 180)}</p>
          </div>
        )}
      </div>

      {result.summary && (
        <div className="mx-5 mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 sm:mx-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Sparkles size={17} />
            <h3 className="text-xs font-bold uppercase tracking-wider">Analysis Summary</h3>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">{result.summary}</p>
        </div>
      )}

      <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-5">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 size={18} />
            <h3 className="text-xs font-bold uppercase tracking-wider">Strengths</h3>
          </div>
          {renderList(result.strengths, "bg-emerald-300", "No strengths recorded.")}
        </div>
        <div className="rounded-2xl border border-red-400/20 bg-red-500/5 p-5">
          <div className="flex items-center gap-2 text-red-300">
            <XCircle size={18} />
            <h3 className="text-xs font-bold uppercase tracking-wider">Weaknesses</h3>
          </div>
          {renderList(result.weaknesses, "bg-red-300", "No weaknesses recorded.")}
        </div>
      </div>

      {result.suggestions?.length > 0 && (
        <div className="mx-5 mb-5 rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5 sm:mx-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Sparkles size={17} />
            <h3 className="text-xs font-bold uppercase tracking-wider">Suggestions</h3>
          </div>
          {renderList(result.suggestions, "bg-cyan-300", "No suggestions available.")}
        </div>
      )}

      {(result.matchedKeywords?.length || result.missingKeywords?.length || result.atsSuggestions?.length) > 0 && (
        <div className="border-t border-white/10 p-5 sm:p-6">
          <div className="flex items-center gap-2 text-emerald-300">
            <Target size={18} />
            <h3 className="text-xs font-bold uppercase tracking-wider">ATS Insights</h3>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-5">
              <h4 className="text-xs font-bold uppercase text-emerald-300">Matched Keywords</h4>
              {renderKeywords(result.matchedKeywords, "border-emerald-400/20 bg-emerald-500/10 text-emerald-300", "No matched keywords found.")}
            </div>
            <div className="rounded-2xl border border-red-400/20 bg-red-500/5 p-5">
              <h4 className="text-xs font-bold uppercase text-red-300">Missing Keywords</h4>
              {renderKeywords(result.missingKeywords, "border-red-400/20 bg-red-500/10 text-red-300", "No missing keywords found.")}
            </div>
          </div>
          {result.atsSuggestions?.length > 0 && (
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/50 p-5">
              <h4 className="text-xs font-bold uppercase text-slate-400">ATS Improvement Notes</h4>
              {renderList(result.atsSuggestions, "bg-emerald-300", "No ATS suggestions available.")}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default HistoryCard;
