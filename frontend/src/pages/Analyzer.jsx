import { useState, useContext, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { Sparkles, ShieldCheck } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";
import AnalyzerHeader from "../components/Dashboard/AnalyzerHeader";
import ResumeInput from "../components/Dashboard/ResumeInput";
import AnalysisResult from "../components/Dashboard/AnalysisResult";

const Analyzer = () => {
  const { API } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const savedData = sessionStorage.getItem("currentAnalysis");
  const previousData = savedData ? JSON.parse(savedData) : {};
  const initialData = location.state?.formData || previousData;
  const [resumeText, setResumeText] = useState(initialData.resumeText || "");
  const [jobDescription, setJobDescription] = useState(
    initialData.jobDescription || ""
  );
  const [resumeFile, setResumeFile] = useState(
    location.state?.formData?.resumeFile || null
  );
  const [resumeLabel, setResumeLabel] = useState(initialData.resumeLabel || "");
  const [jobLabel, setJobLabel] = useState(initialData.jobLabel || "");
  const [analysis, setAnalysis] = useState(previousData.analysis || null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(previousData.saved || false);

  const started = useRef(false);

  const handleAnalyze = async () => {
    if (!resumeText.trim() && !resumeFile) {
      toast.error("Please paste your resume or upload a PDF.");
      return;
    }
    setLoading(true);
    setAnalysis(null);
    setSaved(false);
    try {
      const formData = new FormData();
      formData.append("resumeText", resumeText.trim());
      formData.append("jobDescription", jobDescription.trim());
      formData.append("resumeLabel", resumeLabel.trim());
      formData.append("jobLabel", jobLabel.trim());
      if (resumeFile) {
        formData.append("resumeFile", resumeFile);
      }
      const { data } = await axios.post(`${API}/api/analyzer`,
        formData,{ withCredentials: true });
      const newAnalysis = {
        analysisResult: data.analysis,
        resumeText: data.resumeText,
        jobDescription: data.jobDescription,
        resumeLabel: data.resumeLabel,
        jobLabel: data.jobLabel,
        originalFileName: data.originalFileName,
      };
      setAnalysis(newAnalysis);
      sessionStorage.setItem("currentAnalysis",JSON.stringify({
          ...newAnalysis,
          analysis: newAnalysis,
          saved: false,
        })
      );
      setResumeText(data.resumeText || resumeText);
      setJobDescription(data.jobDescription || jobDescription);
      setResumeLabel(data.resumeLabel || resumeLabel);
      setJobLabel(data.jobLabel || jobLabel);
      toast.success("Resume analyzed successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state?.autoAnalyze && !started.current) {
      started.current = true;
      handleAnalyze();
      navigate(location.pathname, { replace: true, state: null });
    }
  }, []);

  const handleSaveAnalysis = async () => {
    if (!analysis || saving) return;
    setSaving(true);
    try {
      await axios.post(`${API}/api/analyzer/save`,
        {
          resumeText: analysis.resumeText,
          jobDescription: analysis.jobDescription,
          analysisResult: analysis.analysisResult,
          resumeLabel: analysis.resumeLabel,
          jobLabel: analysis.jobLabel,
          originalFileName: analysis.originalFileName,
        },
        { withCredentials: true }
      );
      setSaved(true);
      const currentData = sessionStorage.getItem("currentAnalysis");
      if (currentData) {
        sessionStorage.setItem("currentAnalysis",JSON.stringify({
            ...JSON.parse(currentData),
            saved: true,
          })
        );
      }
      toast.success("Analysis saved successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (setter, value) => {
    setter(value);
    setSaved(false);
  };

  return (
    <div className="min-h-screen bg-[#080d19] text-white">
      <AnalyzerHeader />
      <main className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:py-10">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={19} className="text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Analysis Workspace
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Resume <span className="text-cyan-400">Analysis</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Review your resume details, make changes and analyze your resume
            again whenever you need.
          </p>
        </div>
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <ResumeInput
            resumeText={resumeText}
            setResumeText={(value) =>
              handleInputChange(setResumeText, value)
            }
            jobDescription={jobDescription}
            setJobDescription={(value) =>
              handleInputChange(setJobDescription, value)
            }
            resumeFile={resumeFile}
            setResumeFile={(value) =>
              handleInputChange(setResumeFile, value)
            }
            resumeLabel={resumeLabel}
            setResumeLabel={(value) =>
              handleInputChange(setResumeLabel, value)
            }
            jobLabel={jobLabel}
            setJobLabel={(value) =>
              handleInputChange(setJobLabel, value)
            }
            handleAnalyze={handleAnalyze}
            loading={loading}
          />

          <AnalysisResult
            analysis={analysis}
            loading={loading}
            handleSaveAnalysis={handleSaveAnalysis}
            saving={saving}
            saved={saved}
          />
        </div>

        <div className="mt-8 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/2 px-5 py-4 text-xs text-slate-500">
          <ShieldCheck size={16} className="text-cyan-400" />
          Your resume is analyzed securely.
        </div>
      </main>
    </div>
  );
};

export default Analyzer;
