import { motion } from "motion/react";
import { DoodleArrow, DoodleCircle } from "./Doodles";

const skills = [
  { name: "Verbal & Written Communication", level: 95 },
  { name: "Negotiation & Closing", level: 90 },
  { name: "Vendor Management", level: 92 },
  { name: "Resume Customization", level: 88 },
  { name: "Submission Tracking", level: 94 },
  { name: "US IT Technologies", level: 85 },
  { name: "Tax Terms (W2, C2C, 1099)", level: 96 },
  { name: "Visa Knowledge (H1B, OPT, CPT, GC)", level: 95 },
  { name: "Performance Driven", level: 98 },
];

const techTags = ["Java", ".NET", "DevOps", "Cloud", "Data Engineering", "ATS/CRM", "Dice", "Monster", "LinkedIn Recruiter"];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <DoodleArrow className="absolute bottom-10 right-10 w-32 h-32 -rotate-12 opacity-10" />
      <DoodleCircle className="absolute top-20 left-1/4 w-16 h-16 opacity-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold font-display mb-6">
              Skills & <span className="text-orange-500">Expertise</span>
            </h2>
            <p className="text-gray-400 mb-10 leading-relaxed text-lg">
              Equipped with a comprehensive understanding of the US IT recruitment lifecycle, from sourcing and marketing to negotiation and successful onboarding.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {techTags.map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold text-gray-300 hover:border-orange-500/50 hover:text-orange-500 transition-all cursor-default hover:orange-glow"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="space-y-10">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-3">
                  <span className="text-gray-300 font-bold tracking-wide">{skill.name}</span>
                  <span className="text-orange-500 font-black">{skill.level}%</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                    className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full orange-glow"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
