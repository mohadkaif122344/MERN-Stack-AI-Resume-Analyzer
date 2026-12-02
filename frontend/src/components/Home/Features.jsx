import {Target,BrainCircuit,Search,FileCheck,ChartNoAxesCombined,ShieldCheck,ArrowRight} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Target,
      title: "ATS Score Checker",
      description:
        "Check how well your resume matches a job description and improve your chances of getting shortlisted.",
    },
    {
      icon: BrainCircuit,
      title: "AI Resume Analysis",
      description:
        "Get AI-powered feedback about your resume, including strengths, weaknesses and improvement suggestions.",
    },
    {
      icon: Search,
      title: "Keyword Analysis",
      description:
        "Find important missing keywords from your resume based on the job description.",
    },
    {
      icon: FileCheck,
      title: "Resume Suggestions",
      description:
        "Get practical suggestions to improve your resume content and make it more professional.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Detailed Reports",
      description:
        "Understand your resume performance with an easy-to-read analysis report.",
    },
    {
      icon: ShieldCheck,
      title: "Secure & Private",
      description:
        "Your resume data is handled securely while you analyze and improve your profile.",
    },
  ];

  return (
    <section
      id="features"
      className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-cyan-400">
            Features
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Everything You Need to
            <span className="text-cyan-400"> Improve Your Resume</span>
          </h2>
          <p className="mt-5 leading-7 text-gray-400">
            Get useful insights and actionable suggestions to make your
            resume more effective.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white/2 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/4">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 transition group-hover:bg-cyan-400 group-hover:text-[#07111f]">
                  <Icon size={23} />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-400 opacity-0 transition group-hover:opacity-100">
                  Explore feature
                  <ArrowRight size={15} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
