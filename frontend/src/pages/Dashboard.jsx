import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Sparkles, ShieldCheck, Zap, FileSearch } from
"lucide-react";
import AnalyzerHeader from "../components/Dashboard/AnalyzerHeader";
import ResumeInput from "../components/Dashboard/ResumeInput";

const Dashboard = () => {
  const navigate = useNavigate();
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeLabel, setResumeLabel] = useState("");
  const [jobLabel, setJobLabel] = useState("");

  const handleAnalyze = () => {
    if (!resumeText.trim() && !resumeFile) {
      toast.error("Please paste your resume or upload a PDF.");
      return;
    }
    const formData = {
      resumeText,
      jobDescription,
      resumeFile,
      resumeLabel,
      jobLabel,
    };
    navigate("/analyzer", {state: {
        formData,autoAnalyze: true},
    });
  };

  return (
    <div className="min-h-screen bg-[#080d19] text-white">
      <AnalyzerHeader />
      <main className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:py-10">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                <Sparkles size={17} />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                AI-Powered Workspace
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              AI Resume <span className="text-cyan-400">Analyzer</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Upload your resume, enter job details and get AI-powered feedback
              to improve your career opportunities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/3 px-4 py-3">
              <ShieldCheck size={17} className="text-green-400" />
              <span className="text-xs font-medium text-slate-300">
                Secure Analysis
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/3 px-4 py-3">
              <Zap size={17} className="text-amber-400" />
              <span className="text-xs font-medium text-slate-300">
                AI Powered
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/3 px-4 py-3">
              <FileSearch size={17} className="text-cyan-400" />
              <span className="text-xs font-medium text-slate-300">
                ATS Insights
              </span>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-4xl">
          <ResumeInput
            resumeText={resumeText}
            setResumeText={setResumeText}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            resumeFile={resumeFile}
            setResumeFile={setResumeFile}
            resumeLabel={resumeLabel}
            setResumeLabel={setResumeLabel}
            jobLabel={jobLabel}
            setJobLabel={setJobLabel}
            handleAnalyze={handleAnalyze}
            loading={false}
          />
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/2 px-5 py-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} className="text-cyan-400" />
            Your resume is analyzed securely.
          </div>
          <p className="text-xs text-slate-600">
            ResumeAI · Smart Career Assistant
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
