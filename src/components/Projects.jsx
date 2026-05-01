import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiFolder, FiArrowRight } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { projects } from "../data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects"
          subtitle="Real-world applications I've built using modern web and backend technologies."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, idx) => (
            <motion.div key={project.title} variants={itemVariants}>
              <SpotlightCard className="group h-full flex flex-col justify-between p-6 md:p-8">
                
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FiFolder size={24} />
                  </div>
                  <div className="flex gap-3 text-foreground/50">
                    <motion.a whileHover={{ scale: 1.1, color: "#6366f1" }} href="#" className="transition-colors">
                      <FiGithub size={20} />
                    </motion.a>
                    <motion.a whileHover={{ scale: 1.1, color: "#6366f1" }} href="#" className="transition-colors">
                      <FiExternalLink size={20} />
                    </motion.a>
                  </div>
                </div>

                {/* Body */}
                <div className="flex-grow space-y-4">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground/70">
                    {project.description}
                  </p>
                  
                  {/* Points */}
                  <ul className="space-y-2 text-sm text-foreground/60">
                    {project.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer / Tech Stack */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="https://github.com/Sravanthi-Vasireddy"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            View More on GitHub
            <FiArrowRight />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
