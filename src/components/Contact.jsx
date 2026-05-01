import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { profile } from "../data";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Have a question or want to work together? Leave a message!"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <SpotlightCard className="p-8 flex items-center gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FiMail size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-widest">Email</p>
                <a href={`mailto:${profile.email}`} className="mt-1 block text-lg font-semibold text-foreground transition-colors hover:text-primary">
                  {profile.email}
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8 flex items-center gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <FiMapPin size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-widest">Location</p>
                <p className="mt-1 text-lg font-semibold text-foreground">
                  {profile.location}
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8 flex items-center gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <FiPhone size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-widest">Phone</p>
                <a href={`tel:${profile.phone}`} className="mt-1 block text-lg font-semibold text-foreground transition-colors hover:text-accent">
                  {profile.phone}
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="premium-glass space-y-6 rounded-3xl p-8 md:p-10">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground/80">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground/80">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground/80">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    required
                    className="w-full resize-none rounded-xl border border-foreground/10 bg-background/50 px-4 py-3 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell me about your project..."
                  />
                </div>
              </div>

              {submitted && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-green-500/10 px-4 py-3 text-sm font-medium text-green-500 dark:text-green-400">
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glow-hover group relative flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-8 py-4 font-semibold text-background transition-all disabled:opacity-70"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <FiSend className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
