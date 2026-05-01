import { motion } from "framer-motion";
import { FiCode, FiCpu, FiDatabase, FiTrendingUp, FiZap } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { skillGroups } from "../data";

const skillIconMap = {
  Languages: FiCode,
  Web: FiZap,
  Tools: FiDatabase,
  Concepts: FiCpu
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Technical Expertise"
          title="Skills & Technologies"
          subtitle="A comprehensive toolkit of languages, frameworks, and tools I use to build scalable solutions."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {skillGroups.map((group) => {
            const IconComponent = skillIconMap[group.title] || FiTrendingUp;

            return (
              <motion.div key={group.title} variants={itemVariants}>
                <SpotlightCard className="h-full p-6 md:p-8 group">
                  <div className="relative z-10 space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 text-secondary"
                      >
                        <IconComponent size={24} />
                      </motion.div>
                      <h3 className="text-xl font-bold text-foreground">
                        {group.title}
                      </h3>
                    </div>

                    {/* Items */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, itemIdx) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: itemIdx * 0.05 }}
                          whileHover={{ scale: 1.05, backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}
                          className="rounded-lg bg-foreground/5 border border-foreground/10 px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
