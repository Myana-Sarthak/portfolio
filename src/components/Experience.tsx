import { motion, useScroll, useSpring, useTransform, useInView } from "motion/react";
import { Briefcase, Trophy, Star, GraduationCap, Calendar } from "lucide-react";
import { DoodleZigZag, DoodleSparkle } from "./Doodles";
import React, { useRef } from "react";

const journey = [
  {
    id: 1,
    title: "Sr. Bench Sales Recruiter",
    company: "Sacrosanctinfo LLC",
    period: "March 2024 – Present",
    year: "2024",
    description: "Marketing bench consultants across US market. Expert in rate negotiation (W2, C2C, 1099) and US visa types (H1B, OPT, CPT, GC, USC). Sourcing via major job boards and building strong vendor relationships.",
    icon: <Trophy className="text-orange-400" />,
  },
  {
    id: 2,
    title: "Bench Sales Recruiter",
    company: "Star Technologys",
    period: "Feb 2023 – Feb 2024",
    year: "2023",
    description: "Managed multiple consultants simultaneously across US time zones. Successfully closed deals through strategic rate negotiation and coordination with prime vendors.",
    icon: <Briefcase className="text-orange-400" />,
  },
  {
    id: 3,
    title: "Academic Foundation",
    role: "Graduate (MPCS)",
    company: "Vikas Degree College",
    period: "2020 - 2023",
    year: "2020",
    description: "Completed Bachelor's in Mathematics, Physics, and Computer Science, building a strong analytical and technical foundation.",
    icon: <GraduationCap className="text-orange-400" />,
  },
];

function TimelineItem({ item, index }: { item: typeof journey[0], index: number, key?: React.Key }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <div ref={ref} className={`relative flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Year with Blur Effect */}
      <motion.div
        initial={{ opacity: 0, filter: "blur(20px)", scale: 0.8 }}
        whileInView={{ opacity: 0.05, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute -top-16 left-1/2 -translate-x-1/2 text-[12rem] font-black text-white pointer-events-none select-none z-0"
      >
        {item.year}
      </motion.div>

      {/* Pulsing Dot */}
      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-30">
        <motion.div
          animate={isInView ? {
            scale: [1, 1.4, 1],
            opacity: [1, 0.6, 1],
            boxShadow: [
              "0 0 0 0px rgba(249, 115, 22, 0.4)",
              "0 0 0 15px rgba(249, 115, 22, 0)",
              "0 0 0 0px rgba(249, 115, 22, 0.4)"
            ]
          } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-5 rounded-full bg-orange-500 border-4 border-black orange-glow"
        />
      </div>

      {/* Content Card sliding from L/R */}
      <div className="w-full md:w-[45%] pl-20 md:pl-0 z-10">
        <motion.div
          initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
          className="glass-card p-10 relative overflow-hidden group hover:border-orange-500/30 transition-all duration-500"
        >
          {/* Background Icon */}
          <div className="absolute -top-6 -right-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 scale-[4]">
            {item.icon}
          </div>

          <div className="flex items-center gap-3 text-orange-500 font-bold text-xs uppercase tracking-widest mb-4">
            <Calendar size={14} /> {item.period}
          </div>
          
          <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors">
            {item.title}
          </h3>
          
          <p className="text-xl text-gray-400 font-medium mb-6">
            {item.company}
          </p>

          <p className="text-gray-400 leading-relaxed">
            {item.description}
          </p>
          
          <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
            <Star size={10} className="text-orange-500/40" /> Milestone Reached
          </div>
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-32 bg-black relative overflow-hidden" ref={containerRef}>
      <DoodleZigZag className="absolute top-20 left-10 w-40 h-10 opacity-10 rotate-12" />
      <DoodleSparkle className="absolute bottom-20 right-10 w-20 h-20 opacity-10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-500 text-xs font-bold uppercase tracking-[0.3em] mb-6"
          >
            Professional Journey
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-bold font-display mb-8">
            My <span className="text-orange-500">Story</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-xl leading-relaxed">
            A visual timeline of my professional growth and educational background, showcasing key milestones and achievements.
          </p>
        </div>

        <div className="relative">
          {/* Glowing Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              style={{ scaleY: pathLength }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-orange-500 via-orange-400 to-transparent origin-top shadow-[0_0_20px_rgba(249,115,22,0.6)]"
            />
          </div>

          {/* Journey Steps */}
          <div className="space-y-64">
            {journey.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Final Achievement - Simplified */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-48 p-16 glass-card text-center border-orange-500/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-4xl font-bold text-white mb-6">The Journey Continues</h3>
            <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
              Every role has been a stepping stone towards excellence in the US IT staffing industry. I'm always looking for the next challenge to grow and contribute.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
