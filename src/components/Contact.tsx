import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, Loader2 } from "lucide-react";
import { DoodleArrow, DoodleSparkle } from "./Doodles";
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setError("");

    emailjs.sendForm(
      'service_03axy2f', 
      'template_v28cqdg', 
      form.current, 
      '3S8W9_ljkE57uGDVP'
    )
      .then((result) => {
          console.log(result.text);
          setIsSuccess(true);
          setIsSubmitting(false);
          form.current?.reset();
          setTimeout(() => setIsSuccess(false), 5000);
      }, (error) => {
          console.log(error.text);
          setError("Something went wrong. Please try again later.");
          setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] -z-10" />
      <DoodleArrow className="absolute top-10 left-1/2 w-24 h-24 -rotate-45 opacity-10" />
      <DoodleSparkle className="absolute bottom-20 left-20 w-16 h-16 opacity-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold font-display mb-4">
            Let's <span className="text-orange-500">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to discuss requirements, partnerships, or career opportunities? Reach out and let's build something great together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card p-10 flex items-start gap-8 hover:border-orange-500/30 transition-all group">
              <div className="p-5 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <Mail size={32} />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Email Me</h4>
                <a href="mailto:vinaymyana60@gmail.com" className="text-2xl font-bold text-white hover:text-orange-500 transition-colors">
                  vinaymyana60@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-card p-10 flex items-start gap-8 hover:border-orange-500/30 transition-all group">
              <div className="p-5 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <Phone size={32} />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Call Me</h4>
                <a href="tel:9440425516" className="text-2xl font-bold text-white hover:text-orange-500 transition-colors">
                  +91 9440425516
                </a>
              </div>
            </div>

            <div className="glass-card p-10 flex items-start gap-8 hover:border-orange-500/30 transition-all group">
              <div className="p-5 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <MapPin size={32} />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Location</h4>
                <p className="text-2xl font-bold text-white">
                  Hyderabad, Telangana, India
                </p>
              </div>
            </div>

            <div className="flex gap-6 pt-6">
              <motion.a
                href="https://www.linkedin.com/in/vinaymyana94/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -8, scale: 1.1 }}
                className="p-5 bg-white/5 border border-white/10 rounded-3xl text-gray-400 hover:text-orange-500 hover:border-orange-500/50 transition-all hover:orange-glow"
              >
                <Linkedin size={32} />
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12"
          >
            <form ref={form} className="space-y-8" onSubmit={sendEmail}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="How can I help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors resize-none"
                ></textarea>
              </div>
              
              {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 ${isSuccess ? 'bg-green-500' : 'bg-orange-500 hover:bg-orange-600'} text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all orange-glow text-lg disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <>Sending... <Loader2 size={24} className="animate-spin" /></>
                ) : isSuccess ? (
                  <>Message Sent! <CheckCircle2 size={24} /></>
                ) : (
                  <>Send Message <Send size={24} /></>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
