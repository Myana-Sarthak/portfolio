import { motion } from "motion/react";
import { Megaphone, FileText, CalendarRange, Handshake } from "lucide-react";
import { DoodleSparkle, DoodleZigZag } from "./Doodles";

const services = [
  {
    title: "IT Bench Sales Marketing",
    desc: "Marketing bench consultants across the US and coordinating with prime vendors for high-quality requirements.",
    icon: <Megaphone className="text-orange-500" size={32} />,
  },
  {
    title: "Resume & Submission Management",
    desc: "Customizing resumes per client requirements and managing strategic submissions for maximum visibility.",
    icon: <FileText className="text-orange-500" size={32} />,
  },
  {
    title: "Interview Coordination",
    desc: "Scheduling interviews, preparing candidates, and briefing them on client expectations for success.",
    icon: <CalendarRange className="text-orange-500" size={32} />,
  },
  {
    title: "Rate Negotiation & Closing",
    desc: "Expert contract negotiation (W2/C2C/1099) and ensuring a smooth onboarding process for consultants.",
    icon: <Handshake className="text-orange-500" size={32} />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white/[0.01] relative overflow-hidden">
      <DoodleSparkle className="absolute top-10 left-10 w-20 h-20 opacity-10" />
      <DoodleZigZag className="absolute bottom-10 right-10 w-40 h-10 opacity-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold font-display mb-4">
            Services I <span className="text-orange-500">Offer</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Providing end-to-end recruitment solutions with a focus on quality, speed, and professional integrity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -15 }}
              className="glass-card p-10 group relative overflow-hidden hover:border-orange-500/50"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-orange-500/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="mb-8 p-5 bg-orange-500/10 rounded-2xl inline-block group-hover:bg-orange-500/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-orange-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-base leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
