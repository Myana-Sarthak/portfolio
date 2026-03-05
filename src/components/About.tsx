import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, Calendar, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { DoodleZigZag, DoodleCircle, DoodleSparkle } from "./Doodles";

const education = [
  {
    id: 1,
    degree: "Degree (MPCS)",
    institution: "Vikas Degree College, Satavahana University",
    year: "2023",
    score: "70%",
    description: "Completed my Bachelor's degree with a focus on Mathematics, Physics, and Computer Science. Developed a strong foundation in analytical thinking and software principles.",
    bg: "bg-orange-500/5"
  },
  {
    id: 2,
    degree: "Intermediate (MPC)",
    institution: "Padmasri Junior College",
    year: "2020",
    score: "66%",
    description: "Focused on core sciences and mathematics, building the groundwork for my technical career path.",
    bg: "bg-red-500/5"
  },
  {
    id: 3,
    degree: "SSC",
    institution: "Telangana Secondary School Board",
    year: "2018",
    score: "8.8 GPA",
    description: "Achieved excellence in secondary education, demonstrating consistent performance across all subjects.",
    bg: "bg-orange-600/5"
  },
];

function EducationStory() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex">
          {education.map((item) => (
            <div
              key={item.id}
              className={`group relative h-screen w-screen flex flex-col items-center justify-center px-6 md:px-24 overflow-hidden ${item.bg}`}
            >
              {/* Large Year Typography */}
              <motion.div 
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 0.1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] md:text-[40rem] font-black text-white pointer-events-none select-none"
              >
                {item.year}
              </motion.div>

              <div className="max-w-4xl w-full z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 text-orange-500 font-bold mb-6 uppercase tracking-widest">
                    <GraduationCap size={24} />
                    <span>Education Story</span>
                  </div>
                  <h3 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                    {item.degree}
                  </h3>
                  <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="px-6 py-3 bg-orange-500 text-white font-bold rounded-2xl orange-glow">
                      {item.score}
                    </div>
                    <div className="text-gray-500 font-medium">
                      {item.institution}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative hidden md:block"
                >
                  <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-orange-500/20 to-transparent border border-white/10 flex items-center justify-center p-12">
                    <div className="text-center">
                      <Calendar size={64} className="text-orange-500 mx-auto mb-6" />
                      <p className="text-4xl font-bold text-white">{item.year}</p>
                      <p className="text-gray-500 uppercase tracking-widest mt-2">Academic Year</p>
                    </div>
                  </div>
                  {/* Parallax elements */}
                  <DoodleSparkle className="absolute -top-10 -right-10 w-20 h-20 text-orange-500/30 animate-pulse" />
                  <DoodleCircle className="absolute -bottom-10 -left-10 w-32 h-32 text-orange-500/10 animate-bounce" />
                </motion.div>
              </div>
              
              {/* Scroll Indicator for horizontal */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 text-gray-500 text-sm font-bold uppercase tracking-widest">
                <span>Scroll Down to Explore</span>
                <ArrowRight size={16} className="animate-bounce rotate-90" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="py-24 relative overflow-hidden bg-black">
        <DoodleZigZag className="absolute top-10 right-10 w-40 h-10 opacity-20" />
        <DoodleCircle className="absolute bottom-10 left-10 w-20 h-20 opacity-10" />

        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h2 className="text-5xl md:text-7xl font-bold font-display mb-8">
              About <span className="text-orange-500">Me</span>
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed text-xl">
              <p>
                With over two years of experience in sales recruiting and IT bench sales, I specialize in identifying, marketing, and placing high-performing IT consultants across the US market.
              </p>
              <p>
                I excel in vendor management, rate negotiation, resume marketing, and building strong client relationships that drive successful placements.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {[
                  { label: "Expertise", val: "US IT Bench Sales" },
                  { label: "Focus", val: "Talent Acquisition" },
                  { label: "Strategy", val: "Performance Driven" },
                  { label: "Relations", val: "Vendor Management" }
                ].map((stat) => (
                  <div key={stat.label} className="p-4 glass-card border-white/5">
                    <h4 className="text-orange-500 font-bold mb-1 text-[10px] uppercase tracking-wider">{stat.label}</h4>
                    <p className="text-xs text-gray-500 font-medium">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Horizontal Scrolling Education Story */}
      <EducationStory />
    </>
  );
}
