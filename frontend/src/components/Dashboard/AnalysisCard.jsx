import { useState } from "react";
import { toast } from "react-toastify";
import { Copy, Download, CheckCircle2 } from "lucide-react";
import AnalysisSection from "./AnalysisSection";

const AnalysisCard = ({ analysis, loading }) => {
  const [copied, setCopied] = useState(false);

  if (!analysis && !loading) {
    return (
      <div className="flex min-h-105 items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 text-center text-sm leading-6 text-slate-400">
        No analysis yet. Submit resume text to generate structured feedback.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-105 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-sm text-slate-400">
        Generating analysis...
      </div>
    );
  }

  const showAtsSection = analysis.atsMatchScore !== null &&
    analysis.atsMatchScore !== undefined;

  const atsPercentage = showAtsSection ? Math.min(100, Math.max(0, Number(analysis.atsMatchScore) * 10)) : 0;

  const getScoreColor = (score) => {
    if (score < 5) {
      return {
        stroke: "#ef4444",
        text: "text-red-400",
        label: "Needs Improvement",
      };
    }

    if (score < 7.5) {
      return {
        stroke: "#f59e0b",
        text: "text-amber-400",
        label: "Average",
      };
    }

    return {
      stroke: "#22c55e",
      text: "text-green-400",
      label: "Good",
    };
  };

  const atsColor = getScoreColor(Number(analysis.atsMatchScore));
  const correctedResume = analysis.correctedResume || "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(correctedResume);
      setCopied(true);
      toast.success("Corrected resume copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy resume.");
    }
  };

  const handleDownload = () => {
    if (!correctedResume) return;

    const blob = new Blob([correctedResume], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AI-Corrected-Resume.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className={`grid gap-4 ${showAtsSection ? "md:grid-cols-2" : ""}`}>
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
            Overall Resume Score
          </p>
          <div className="mt-3 flex items-end gap-3">
            <h3 className="text-5xl font-semibold text-white">
              {analysis.overallScore}
            </h3>
            <span className="pb-2 text-sm text-slate-300">/ 10</span>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Overall quality of your resume
          </p>
        </div>
        {showAtsSection && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              ATS Match Score
            </p>
            <div className="relative h-36 w-36">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="none"
                  className="text-white/10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke={atsColor.stroke}
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${(atsPercentage / 100) * 301.59} 301.59`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {atsPercentage.toFixed(0)}%
                </span>
                <span className="text-xs text-slate-400">
                  {analysis.atsMatchScore}/10
                </span>
              </div>
            </div>
            <p className={`mt-3 text-sm font-semibold ${atsColor.text}`}>
              {atsColor.label}
            </p>
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Summary
        </h3>
        <p className="text-sm leading-7 text-slate-300">
          {analysis.summary}
        </p>
      </div>
      {showAtsSection && analysis.matchedKeywords?.length > 0 && (
        <div className="rounded-3xl border border-green-400/20 bg-green-400/10 p-6">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-green-300">
            Matched Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.matchedKeywords.map((word, index) => (
              <span
                key={index}
                className="rounded-full border border-green-400/20 bg-green-500/20 px-3 py-1 text-sm text-green-200">
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
      {showAtsSection && analysis.missingKeywords?.length > 0 && (
        <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-6">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300">
            Missing Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.missingKeywords.map((word, index) => (
              <span
                key={index}
                className="rounded-full border border-yellow-400/20 bg-yellow-500/20 px-3 py-1 text-sm text-yellow-200">
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
      <AnalysisSection
        title="Key Strengths"
        items={analysis.strengths}
        color="green"/>
      <AnalysisSection
        title="Areas for Improvement"
        items={analysis.weaknesses}
        color="yellow"/>
      <AnalysisSection
        title="Actionable Suggestions"
        items={analysis.suggestions}
        color="blue"/>
      {correctedResume && (
        <div className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-cyan-400/5">
          <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-cyan-300">
                <CheckCircle2 size={18} />
                <h3 className="text-sm font-bold">
                  AI Corrected Resume
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Improved resume based on AI feedback
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10">
                <Copy size={14} />
                {copied ? "Copied" : "Copy"}
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-xl bg-cyan-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                <Download size={14} />
                Download
              </button>
            </div>
          </div>

          <div className="max-h-105 overflow-y-auto p-5">
            <pre className="whitespace-pre-wrap wrap-break-words font-sans text-sm leading-7 text-slate-300">
              {correctedResume}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisCard;
