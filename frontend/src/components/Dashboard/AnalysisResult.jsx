import { useEffect, useState } from "react";
import { Sparkles, Save, CheckCircle2, Clock, FileText, Copy, Award} from "lucide-react";

const AnalysisResult = ({analysis, loading, handleSaveAnalysis, saving, saved}) => {
  const result = analysis?.analysisResult || null;
  const [correctedResume, setCorrectedResume] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCorrectedResume(result?.correctedResume || "");
  }, [result?.correctedResume]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(correctedResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log(error);
    }
  };

  const atsScore = Math.min(100, Math.max(0, Number(result?.atsMatchScore) || 0));
  const resumeScore = Math.min(10, Math.max(0, Number(result?.overallScore) || 0));

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-700 bg-[#0b1424] shadow-xl">

      <div className="border-b border-slate-700 bg-linear-to-r from-blue-500/10 to-cyan-500/5 p-5">
        <h2 className="text-2xl font-bold text-white">Resume Analysis</h2>
        <p className="mt-2 text-sm text-slate-400">
          AI-powered resume evaluation and suggestions.
        </p>
      </div>
      <div className="space-y-6 p-4 sm:p-6">
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400" />
            <p className="mt-4 text-sm text-slate-400">Analyzing your resume...</p>
          </div>
        )}
        {!loading && result && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-700 bg-[#111c30] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-slate-400">
                  <Award size={18} />
                  <span className="text-sm">Resume Score</span>
                </div>
                <h3 className="mt-3 text-3xl font-bold text-cyan-400">
                  {result.overallScore ?? "--"}<span className="text-base text-slate-500">/10</span>
                </h3>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-cyan-400"
                    style={{ width: `${resumeScore * 10}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-[#111c30] p-4 sm:p-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#334155" strokeWidth="9" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke="#34d399" strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={`${atsScore * 2.64} 264`}
                    />
                  </svg>
                  <span className="absolute text-lg font-bold text-emerald-400">
                    {result.atsMatchScore ?? 0}%
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">
                    ATS Readiness Score
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {analysis?.jobDescription?.trim()
                      ? "Job compatibility"
                      : "General resume readiness"}
                  </p>
                </div>
              </div>
            </div>

            {result.summary && (
              <div className="rounded-2xl border border-cyan-400/20 bg-linear-to-br from-cyan-400/10 to-blue-500/5 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles size={18} className="text-cyan-400" />
                  <h3 className="font-bold text-white">AI Resume Summary</h3>
                </div>
                <p className="text-sm leading-7 text-slate-300">{result.summary}</p>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              {["strengths", "weaknesses"].map((key) => (
                result[key]?.length > 0 && (
                  <div key={key} className="rounded-2xl border border-slate-700 bg-[#111c30] p-5">
                    <h3 className={`mb-3 font-bold ${key === "strengths" ? "text-emerald-400" : "text-rose-400"}`}>
                      {key === "strengths" ? "Your Strengths" : "Areas to Improve"}
                    </h3>
                    {result[key].map((item, i) => (
                      <p key={i} className="mb-2 text-sm text-slate-300">
                        {key === "strengths" ? "✓" : "•"} {item}
                      </p>
                    ))}
                  </div>
                )
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {["matchedKeywords", "missingKeywords"].map((key) => (
                <div key={key} className="rounded-2xl border border-slate-700 bg-[#111c30] p-5">
                  <h3 className={`mb-3 font-bold ${key === "matchedKeywords" ? "text-emerald-400" : "text-rose-400"}`}>
                    {key === "matchedKeywords" ? "Matched Keywords" : "Missing Keywords"}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result[key]?.map((item, i) => (
                      <span key={i} className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs text-slate-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {["atsSuggestions", "suggestions"].map((key) => (
              result[key]?.length > 0 && (
                <div key={key} className="rounded-2xl border border-slate-700 bg-[#111c30] p-5">
                  <h3 className="mb-3 font-bold text-cyan-400">
                    {key === "atsSuggestions" ? "ATS Suggestions" : "General Suggestions"}
                  </h3>
                  {result[key].map((item, i) => (
                    <p key={i} className="mb-2 text-sm text-slate-300">• {item}</p>
                  ))}
                </div>
              )
            ))}

            {correctedResume && (
              <div className="rounded-2xl border border-slate-700 bg-[#111c30] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FileText className="text-cyan-400" size={21} />
                    <div>
                      <h3 className="font-bold text-white">AI Corrected Resume</h3>
                      <p className="text-xs text-slate-400">A4 Resume Preview</p>
                    </div>
                  </div>
                  <button onClick={handleCopy} className="flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 cursor-pointer duration-300 hover:bg-cyan-600">
                    {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="overflow-x-auto rounded-xl bg-[#0b1424] p-3">
                  <div className="mx-auto min-h-280.75 w-full max-w-198.5 bg-[#172338] p-8 shadow-xl sm:p-12">
                    <textarea
                      value={correctedResume}
                      onChange={(e) => setCorrectedResume(e.target.value)}
                      className="min-h-275.5 w-full resize-none overflow-hidden bg-transparent text-sm leading-7 text-slate-200 outline-none"
                      spellCheck={false}
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {analysis && !loading && (
          <div className="border-t border-slate-700 pt-5">
            <p className="mb-4 flex items-center gap-2 text-xs text-slate-500">
              <Clock size={14} /> Save this report to access it later.
            </p>
            <button
              onClick={handleSaveAnalysis}
              disabled={saving || saved}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold ${
                saved ? "bg-emerald-400/10 text-emerald-300" : "bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 disabled:opacity-50 cursor-pointer hover:scale-95 duration-300 hover:bg-cyan-600"
              }`}
            >
              {saved ? <><CheckCircle2 size={18} /> Analysis Saved</> : saving ? "Saving Analysis..." : <><Save size={18} /> Save Analysis</>}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AnalysisResult;
