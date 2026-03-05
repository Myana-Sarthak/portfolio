import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { DoodleArrow, DoodleSparkle, DoodleCircle } from "./Doodles";

const roles = ["Sr. Bench Sales Recruiter", "IT Staffing Specialist", "Vendor Relations Expert"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[100px]" />

      {/* Doodles */}
      <DoodleSparkle className="absolute top-1/4 left-10 w-16 h-16 opacity-40" />
      <DoodleCircle className="absolute bottom-1/4 right-1/4 w-32 h-32 opacity-20" />
      <DoodleArrow className="absolute top-20 right-20 w-24 h-24 rotate-45 opacity-30" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-green-500 font-bold tracking-[0.2em] uppercase mb-6 text-xs flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="animate-pulse neon-text-green">Open to Opportunities</span>
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold font-display leading-tight mb-6">
            <span className="text-sm md:text-base font-medium text-white block mb-2 opacity-80 uppercase tracking-[0.3em]">Hello, I'm</span>
            <span className="text-gradient">Vinay Myana</span>
          </h1>
          <div className="h-12 mb-6">
            <p className="text-2xl md:text-3xl font-medium text-gray-300">
              I am a <span className="text-orange-500 font-bold">{displayText}</span>
              <span className="animate-pulse">|</span>
            </p>
          </div>
          <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
            Connecting Top-Tier IT Talent with Leading US Clients. Specializing in identifying, marketing, and placing high-performing IT consultants across the US market.
          </p>
          
          <div className="flex flex-wrap gap-3 mb-10">
            {["IT Staffing", "Rate Negotiable", "Vendor Management", "Scheduling Interviews", "Screening Resumes"].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-xs font-bold text-orange-500/80 uppercase tracking-wider"
              >
                {item}
              </motion.div>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#placements"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl flex items-center gap-2 transition-all orange-glow"
            >
              View My Work <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
            {/* Glowing Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-orange-500/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-[-20px] rounded-full border border-orange-500/10 animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* Profile Frame */}
            <div className="absolute inset-4 rounded-[4rem] overflow-hidden border-4 border-orange-500 orange-glow rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://i.postimg.cc/RVhK4wCS/Whats-App-Image-2026-03-04-at-2-47-19-PM.jpg"
                alt="Vinay Myana"
                className="w-full h-full object-cover -rotate-3 hover:rotate-0 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Glass Bubbles */}
            <motion.div
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-2xl shadow-2xl z-20"
            >
              <p className="text-white font-bold text-sm tracking-tight">IT Staffing</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-16 bg-orange-500/20 backdrop-blur-xl border border-orange-500/30 px-6 py-3 rounded-2xl shadow-2xl z-20"
            >
              <p className="text-orange-500 font-bold text-sm tracking-tight">Sales Recruiter</p>
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 bg-black/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl"
            >
              <p className="text-orange-500 font-bold text-3xl">2+ Years</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider font-bold">Experience</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
