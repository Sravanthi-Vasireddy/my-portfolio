import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { certifications } from "../data";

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

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Certifications"
          subtitle="A showcase of my participations, hackathons, and certifications."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certifications.map((cert, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <SpotlightCard className="p-6 md:p-8 text-center h-full flex flex-col items-center justify-center group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-white"
                >
                  <FiAward size={28} />
                </motion.div>
                <h3 className="text-lg font-semibold text-foreground md:text-xl leading-tight">
                  {cert}
                </h3>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
