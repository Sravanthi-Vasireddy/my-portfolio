import { motion } from "framer-motion";
import { FiBook, FiAward } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { education } from "../data";

const iconMap = {
  "B.Tech CSE": LuGraduationCap,
  "Class 12 (Intermediate)": FiBook,
  "Class 10": FiAward
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          subtitle="My educational milestones and academic achievements."
        />

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8"
        >
          {education.map((edu, idx) => {
            const IconComponent = iconMap[edu.title] || FiBook;

            return (
              <motion.div
                key={edu.title}
                variants={itemVariants}
                className="relative grid gap-6 md:grid-cols-[60px_1fr]"
              >
                {/* Timeline Line and Icon */}
                <div className="relative flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 text-primary shadow-lg shadow-primary/20"
                  >
                    <IconComponent size={24} />
                  </motion.div>

                  {idx < education.length - 1 && (
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: 120 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="mt-4 w-1 bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent"
                    />
                  )}
                </div>

                {/* Content Card */}
                <SpotlightCard className="p-6 md:p-8">
                  <div className="relative z-10 space-y-2">
                    <h3 className="text-xl font-semibold text-foreground md:text-2xl">
                      {edu.title}
                    </h3>
                    <p className="text-base font-medium text-primary">
                      {edu.institution}
                    </p>
                    <div className="flex flex-col gap-1 pt-2 md:flex-row md:items-center md:gap-4 md:pt-3">
                      <span className="inline-flex items-center rounded-lg bg-foreground/5 px-3 py-1 text-sm text-foreground/80">
                        {edu.period}
                      </span>
                      <span className="text-gradient font-semibold">
                        {edu.detail}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="premium-glass mt-16 grid gap-4 rounded-3xl p-8 md:grid-cols-3"
        >
          <div className="text-center">
            <p className="text-gradient text-3xl font-bold">9.17</p>
            <p className="mt-2 text-sm text-foreground/60 uppercase tracking-wider font-medium">Current CGPA</p>
          </div>
          <div className="text-center">
            <p className="text-gradient text-3xl font-bold">94.7%</p>
            <p className="mt-2 text-sm text-foreground/60 uppercase tracking-wider font-medium">Class 12 Score</p>
          </div>
          <div className="text-center">
            <p className="text-gradient text-3xl font-bold">100%</p>
            <p className="mt-2 text-sm text-foreground/60 uppercase tracking-wider font-medium">Class 10 Score</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
