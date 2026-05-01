import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone
} from "react-icons/fi";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import {
  certifications,
  education,
  profile,
  projects,
  skillGroups
} from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" }
  })
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001
  });

  return (
    <div className="relative overflow-hidden bg-base text-slate-100">
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-indigo-400 via-cyan-300 to-purple-400"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-mesh-gradient" />
      <div className="noise-overlay" />
      <div className="spotlight float-slow right-[8%] top-24 bg-indigo-500/25" />
      <div className="spotlight float-medium left-[3%] top-[38%] bg-cyan-400/20" />
      <div className="spotlight float-slow bottom-0 right-[20%] bg-purple-500/20" />
      <Navbar />

      <main id="home" className="mx-auto max-w-6xl px-4 pb-20 md:px-8">
        <section className="section-anchor flex min-h-[82vh] items-center pt-12 md:pt-16">
          <div className="w-full">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="glass-soft mb-5 inline-flex rounded-full px-4 py-1 text-xs font-medium uppercase tracking-[0.18em] text-indigo-200"
            >
              Full Stack Portfolio
            </motion.p>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl"
            >
              <span className="animated-gradient-text">{profile.name}</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-5 max-w-3xl text-lg text-slate-300 md:text-xl"
            >
              {profile.role}
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-7 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base"
            >
              {profile.summary}
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,0.45)] transition-all duration-300"
              >
                Contact Me <FiArrowRight />
              </motion.a>
              <motion.div
                whileHover={{ x: 3 }}
                className="glass-soft flex items-center gap-3 rounded-full px-4 py-2 text-slate-300"
              >
                <FiMapPin />
                <span className="text-sm">{profile.location}</span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section-anchor py-16">
          <SectionHeading
            eyebrow="About"
            title="Building practical products with strong engineering fundamentals."
            subtitle={profile.summary}
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -5 }}
            className="glass interactive-card glow-ring rounded-3xl p-7 shadow-glow md:p-10"
          >
            <p className="leading-relaxed text-slate-200">
              I am a Computer Science undergraduate focused on writing reliable,
              scalable software across web and enterprise use cases. I enjoy
              combining clean frontend experiences with robust backend logic and
              continuously sharpening problem-solving through data structures and
              systems-oriented learning.
            </p>
          </motion.div>
        </section>

        <section id="skills" className="section-anchor py-16">
          <SectionHeading
            eyebrow="Skills"
            title="Technologies and concepts I work with"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={index}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glass interactive-card rounded-2xl p-6 transition-transform"
              >
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-indigo-100"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-anchor py-16">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work blending backend logic and user-focused interfaces"
          />
          <div className="grid gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                whileHover={{ y: -8, scale: 1.01 }}
                className="glass interactive-card rounded-3xl p-6 md:p-8"
              >
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {project.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-indigo-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2 }}
                      className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-xs text-slate-100"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="section-anchor py-16">
          <SectionHeading
            eyebrow="Education"
            title="Academic timeline"
            subtitle="A strong record of consistency and growth."
          />
          <div className="relative ml-2 border-l border-white/20 pl-8">
            {education.map((item, index) => (
              <motion.article
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={index}
                whileHover={{ x: 8 }}
                className="glass-soft interactive-card relative mb-8 rounded-2xl p-5"
              >
                <span className="absolute -left-[2.12rem] top-6 h-3.5 w-3.5 rounded-full border-2 border-indigo-300 bg-base" />
                <p className="text-xs uppercase tracking-[0.18em] text-indigo-200">
                  {item.period}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.institution}</p>
                <p className="mt-2 text-sm text-slate-200">{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="activities" className="section-anchor py-16">
          <SectionHeading
            eyebrow="Activities"
            title="Certifications and participation highlights"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {certifications.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                custom={index}
                whileHover={{ y: -6, scale: 1.01 }}
                className="glass interactive-card rounded-2xl p-5 text-sm text-slate-100"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="section-anchor py-16">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something impactful together."
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="glass glow-ring rounded-3xl p-7 md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glass-soft group rounded-2xl p-5 transition-all duration-300 hover:border-indigo-300/50"
              >
                <div className="mb-2 flex items-center gap-2 text-indigo-200">
                  <FiMail />
                  <span className="text-xs uppercase tracking-[0.16em]">Email</span>
                </div>
                <p className="text-sm text-slate-100 group-hover:text-white">
                  {profile.email}
                </p>
              </motion.a>
              <motion.a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="glass-soft group rounded-2xl p-5 transition-all duration-300 hover:border-indigo-300/50"
              >
                <div className="mb-2 flex items-center gap-2 text-indigo-200">
                  <FiPhone />
                  <span className="text-xs uppercase tracking-[0.16em]">Phone</span>
                </div>
                <p className="text-sm text-slate-100 group-hover:text-white">
                  {profile.phone}
                </p>
              </motion.a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-slate-300">
              <motion.a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                className="glass-soft rounded-full p-3 transition-colors hover:border-white/40 hover:text-white"
                aria-label="GitHub"
              >
                <FiGithub />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                className="glass-soft rounded-full p-3 transition-colors hover:border-white/40 hover:text-white"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

export default App;
