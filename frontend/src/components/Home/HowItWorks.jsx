import {Upload, FileText, Sparkles} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: Upload,
      title: "Upload Your Resume",
      description:
        "Upload your existing resume in PDF format to get started.",
    },
    {
      number: "02",
      icon: FileText,
      title: "Add Job Description",
      description:
        "Paste the job description for the position you want to apply for.",
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Get AI Analysis",
      description:
        "Let AI analyze your resume and provide detailed feedback.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-white/10 bg-[#0c1423] px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-cyan-400">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Get Your Resume Analyzed in
            <span className="text-cyan-400"> 3 Simple Steps</span>
          </h2>
          <p className="mt-5 text-gray-400">
            Start improving your resume with a simple and easy process.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                  <Icon size={28} />
                </div>
                <span className="text-xs font-bold tracking-widest text-cyan-400">
                  STEP {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
