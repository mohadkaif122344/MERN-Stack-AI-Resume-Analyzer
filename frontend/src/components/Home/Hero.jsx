import { useContext } from "react";
import { Link } from "react-router-dom";
import { Sparkles, FileText, ArrowRight, CheckCircle2, Zap, Award, XCircle, TrendingUp } from "lucide-react";
import { AuthContext } from "../../context/AuthProvider";

const Hero = () => {
  const { user } = useContext(AuthContext);
  const atsScore = 92;
  const circumference = 2 * Math.PI * 26;
  const atsLabel = atsScore >= 85 ? "Excellent Match" : atsScore >= 70 ? "Good Match" : "Needs Improvement";

  return (
    <section id="home" className="relative scroll-mt-24 px-5 pb-24 pt-40 sm:px-8 lg:pb-32 lg:pt-48">
      <div className="absolute left-1/2 top-20 z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <Sparkles size={15} className="text-cyan-400" />
            <span className="text-xs font-semibold tracking-wide text-cyan-300">AI POWERED RESUME ANALYZER</span>
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Make Your Resume
            <span className="block bg-linear-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Stand Out With AI
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            Analyze your resume, check your ATS score and discover what recruiters are looking for. Get smart AI suggestions to improve your chances of landing your dream job.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link to={user ? "/dashboard" : "/signup"}
              className="group flex items-center justify-center gap-3 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-7 py-4 font-bold text-[#07111f] shadow-lg shadow-cyan-500/10 transition hover:-translate-y-1 hover:shadow-cyan-500/30">
              Analyze Your Resume
              <ArrowRight size={19} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-cyan-400" />
              AI-powered insights
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-cyan-400" />
              ATS score analysis
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-linear-to-r from-cyan-500/10 to-blue-500/10 blur-2xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#101827] p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                  <FileText className="text-cyan-400" size={21} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Resume Analysis</h3>
                  <p className="text-xs text-gray-500">AI generated report</p>
                </div>
              </div>
              <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs font-medium text-green-400">
                Completed
              </span>
            </div>

            <div className="grid gap-4 py-6 sm:grid-cols-2">
              <div className="flex min-h-40 flex-col justify-center rounded-2xl border border-white/10 bg-[#172235] p-5">
                <p className="flex items-center gap-2 text-xs text-gray-400">
                  <Award size={16} /> Resume Score
                </p>
                <p className="mt-3 text-3xl font-bold text-cyan-400">
                  8.5<span className="text-base text-gray-500">/10</span>
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
                  <div className="h-full w-[85%] rounded-full bg-cyan-400 transition-all duration-1000" />
                </div>
              </div>

              <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#172235] p-5">
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#334155" strokeWidth="6" />
                    <circle
                      cx="32" cy="32" r="26"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * (1 - atsScore / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <span className="absolute text-lg font-bold text-emerald-400">{atsScore}%</span>
                </div>
                <p className="mt-3 text-xs font-semibold text-white">ATS Compatibility</p>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-400">
                  <TrendingUp size={13} /> {atsLabel}
                </p>
                <p className="mt-1 text-[10px] text-gray-500">85%+ Excellent Score</p>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
              <div className="flex items-center gap-2 text-cyan-400">
                <Sparkles size={18} />
                <h3 className="text-sm font-bold text-white">AI Resume Summary</h3>
              </div>
              <p className="mt-4 text-xs leading-6 text-gray-300">
                A well-structured resume highlighting relevant skills, practical experience, and professional achievements. A few targeted improvements can make it even stronger.
              </p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-400/15 bg-[#172235] p-5">
                <div className="mb-4 flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={17} />
                  <h3 className="text-sm font-bold">Your Strengths</h3>
                </div>
                <ul className="space-y-3 text-xs leading-5 text-gray-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                    Relevant technical skills
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                    Clear project descriptions
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-400/15 bg-[#172235] p-5">
                <div className="mb-4 flex items-center gap-2 text-rose-400">
                  <XCircle size={17} />
                  <h3 className="text-sm font-bold">Areas to Improve</h3>
                </div>
                <ul className="space-y-3 text-xs leading-5 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-rose-400">•</span>
                    Add measurable achievements
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-rose-400">•</span>
                    Improve keyword relevance
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 top-20 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#172235] p-3 shadow-xl sm:flex">
            <div className="rounded-lg bg-green-400/10 p-2">
              <Zap size={19} className="text-green-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">AI Powered</p>
              <p className="text-[10px] text-gray-500">Smart analysis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
