import { motion } from "motion/react";
import { ExternalLink, CheckCircle } from "lucide-react";
import { DoodleArrow, DoodleCircle } from "./Doodles";

const placements = [
  {
    role: "Java Developer",
    client: "Hitachi / Discover Card",
    status: "Successful",
    date: "Jan 8",
  },
  {
    role: "QA Automation Engineer",
    client: "Mphasis / JPMC",
    status: "Successful",
  },
  {
    role: "Data Engineer",
    client: "TCS / Walmart",
    status: "Successful",
  },
  {
    role: "Java Developer",
    client: "TCS / Equifax",
    status: "Successful",
  },
  {
    role: "QA Engineer",
    client: "Alo Yoga",
    status: "Successful",
  },
  {
    role: "Cloud Engineer",
    client: "LTIMindtree",
    status: "Successful",
  },
];

export default function Placements() {
  return (
    <section id="placements" className="py-24 relative overflow-hidden">
      <DoodleArrow className="absolute top-20 right-10 w-24 h-24 rotate-[140deg] opacity-10" />
      <DoodleCircle className="absolute bottom-20 left-10 w-32 h-32 opacity-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl font-bold font-display mb-4">
              Notable <span className="text-orange-500">Placements</span>
            </h2>
            <p className="text-gray-400 max-w-xl text-lg">
              Showcasing a history of high-impact placements with top-tier global clients and prime vendors.
            </p>
          </div>
          <div className="flex items-center gap-4 px-8 py-4 bg-orange-500/10 border border-orange-500/20 rounded-[2rem] orange-glow">
            <span className="text-5xl font-black text-orange-500">06</span>
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-tight">Total<br/>Placements</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-10 group hover:border-orange-500/50 transition-all relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors" />
              
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-orange-500/10 rounded-2xl">
                  <CheckCircle className="text-orange-500" size={28} />
                </div>
                {item.date && (
                  <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] bg-orange-500/10 px-4 py-1.5 rounded-full border border-orange-500/20">
                    Recent: {item.date}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">
                {item.role}
              </h3>
              <p className="text-gray-400 text-base mb-8 flex items-center gap-2">
                <ExternalLink size={16} className="text-orange-500" /> {item.client}
              </p>
              
              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</span>
                <span className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                  {item.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
