import { useContext } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";
import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import Features from "../components/Home/Features";
import HowItWorks from "../components/Home/HowItWorks";

const Home = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="min-h-screen overflow-hidden bg-[#080d19] text-white">
      <Navbar />
      <Hero />
      <section className="border-y border-white/10 bg-white/2 px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: "AI", label: "Powered Analysis" },
            { value: "ATS", label: "Compatibility Check" },
            { value: "24/7", label: "Available Anytime" },
            { value: "PDF", label: "Resume Support" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <h3 className="text-3xl font-extrabold text-cyan-400">
                {item.value}
              </h3>
              <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>
      <Features />
      <HowItWorks />
      <section className="px-5 py-24 sm:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-linear-to-br from-[#102b43] via-[#102139] to-[#11152c] px-6 py-16 text-center sm:px-12">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[90px]" />
          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
              <Sparkles size={28} />
            </div>
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold sm:text-4xl">
              Ready to Make Your Resume
              <span className="text-cyan-400"> Job-Ready?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
              Start analyzing your resume today and discover how you can
              improve your chances of getting noticed by recruiters.
            </p>
            <Link
              to={user ? "/dashboard" : "/signup"}
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-8 py-4 font-bold text-[#07111f] transition hover:-translate-y-1 hover:bg-cyan-300">
              Get Started for Free
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
