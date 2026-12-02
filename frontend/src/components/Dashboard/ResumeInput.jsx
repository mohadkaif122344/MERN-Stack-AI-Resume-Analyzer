import { FileText, Upload, Sparkles, FileCheck, X, ScanSearch } from "lucide-react";

const ResumeInput = ({
  resumeText, setResumeText, jobDescription, setJobDescription,
  resumeFile, setResumeFile, resumeLabel, setResumeLabel,
  jobLabel, setJobLabel, handleAnalyze, loading, error
}) => {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file?.type === "application/pdf") setResumeFile(file);
    else if (file) e.target.value = "";
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111b2c] shadow-2xl shadow-black/20">
      <div className="border-b border-white/10 bg-linear-to-r from-cyan-500/10 to-transparent p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Your Resume</h2>
            <p className="mt-1 text-sm text-slate-400">Upload or paste your resume for AI-powered analysis.</p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">Resume Name <span className="font-normal text-slate-500">(Optional)</span></label>
            <input
              value={resumeLabel}
              onChange={(e) => setResumeLabel(e.target.value)}
              placeholder="e.g. My Developer Resume"
              className="w-full rounded-xl border border-white/10 bg-[#0a1220] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-200">Job Title <span className="font-normal text-slate-500">(Optional)</span></label>
            <input
              value={jobLabel}
              onChange={(e) => setJobLabel(e.target.value)}
              placeholder="e.g. MERN Stack Developer"
              className="w-full rounded-xl border border-white/10 bg-[#0a1220] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50"
            />
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-200">Paste Resume Content</label>
            <span className="text-xs text-slate-500">{resumeText.length} characters</span>
          </div>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your complete resume here..."
            className="min-h-80 w-full resize-y rounded-2xl border border-white/10 bg-[#0a1220] px-5 py-4 text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50"
          />
        </div>

        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-200">
            Upload Resume PDF <span className="font-normal text-slate-500">(Optional)</span>
          </label>
          <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-700 bg-[#0a1220] px-5 py-7 text-center transition hover:border-cyan-400/50 hover:bg-cyan-400/5">
            <Upload size={28} className="mb-3 text-cyan-400 transition group-hover:scale-110" />
            <p className="text-sm font-semibold text-white">Click to upload PDF</p>
            <p className="mt-1 text-xs text-slate-500">PDF files only</p>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {resumeFile && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-green-400/20 bg-green-400/5 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <FileCheck size={20} className="shrink-0 text-green-400" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{resumeFile.name}</p>
                  <p className="text-xs text-slate-500">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setResumeFile(null)}
                className="cursor-pointer rounded-lg p-2 text-slate-400 transition hover:bg-red-400/10 hover:text-red-400"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-200">
            Job Description <span className="font-normal text-slate-500">(Optional)</span>
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste job description to check ATS compatibility..."
            className="min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-[#0a1220] px-5 py-4 text-sm leading-7 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-400/50"
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading || (!resumeText.trim() && !resumeFile)}
          className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:shadow-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
              Analyzing Resume...
            </>
          ) : (
            <>
              <ScanSearch size={19} />
              Analyze My Resume
              <Sparkles size={17} className="transition group-hover:rotate-12" />
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default ResumeInput;
