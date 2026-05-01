import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center pt-20">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
          
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20 dark:text-indigo-300">
                🚀 Available for new opportunities
              </span>
              <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
                Hi, I'm <br />
                <span className="text-gradient leading-tight">{profile.name.split(" ")[0]}</span><br/>
                <span className="text-gradient leading-tight">{profile.name.split(" ")[1]}</span>
              </h1>
              <p className="text-2xl font-semibold text-foreground/80">
                {profile.role}
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="max-w-lg text-lg leading-relaxed text-foreground/60">
              {profile.summary}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glow-hover group relative flex items-center gap-2 rounded-xl bg-foreground px-8 py-4 font-semibold text-background transition-all"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get in Touch
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="premium-glass flex items-center gap-2 rounded-xl px-8 py-4 font-semibold transition-colors hover:bg-white/50 dark:hover:bg-black/50"
              >
                View Work
              </motion.a>

              <motion.a
                href="/sravanthi_resume.pdf"
                download="sravanthi_resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="premium-glass flex items-center gap-2 rounded-xl px-8 py-4 font-semibold transition-colors hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20"
              >
                <FiDownload className="text-lg" />
                Resume
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-6 pt-4">
              {[
                { icon: FiGithub, href: "https://github.com/Sravanthi-Vasireddy" },
                { icon: FiLinkedin, href: "https://www.linkedin.com/in/sravanthi-vasireddy-93675529b/" },
                { icon: FiMail, href: `mailto:${profile.email}` }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, color: "#6366f1" }}
                  className="text-foreground/60 transition-colors"
                >
                  <social.icon size={26} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Premium Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="relative mx-auto hidden aspect-square w-full max-w-md md:block"
            style={{ perspective: 1000 }}
          >
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent opacity-30 blur-3xl" />
            
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="premium-glass relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/20 p-2 shadow-2xl"
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[2rem] bg-gradient-to-br from-foreground/5 to-transparent">
                <div className="relative mb-8 h-40 w-40 overflow-hidden rounded-full border-4 border-background/50 shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-accent/80" />
                  <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white">
                    VS
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="text-gradient text-2xl font-bold">{profile.name}</h3>
                  <p className="mt-2 text-sm font-medium tracking-wide text-foreground/60 uppercase">
                    Software Engineer
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
