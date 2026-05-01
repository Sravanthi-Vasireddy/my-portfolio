import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: FiGithub, href: "https://github.com/Sravanthi-Vasireddy", label: "GitHub" },
    { icon: FiLinkedin, href: "https://www.linkedin.com/in/sravanthi-vasireddy-93675529b/", label: "LinkedIn" },
    { icon: FiMail, href: "mailto:sravanthivasireddy26@gmail.com", label: "Email" }
  ];

  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 bg-background/50 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="text-xl font-semibold text-gradient"
            >
              VS
            </motion.a>
            <p className="text-sm leading-relaxed text-foreground/60">
              Full Stack Developer passionate about building clean, scalable, and user-friendly applications.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-foreground/60">
              {["About", "Projects", "Skills", "Education", "Contact"].map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    whileHover={{ x: 4, color: "#6366f1" }}
                    className="inline-block transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Connect
            </h3>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -4, color: "#6366f1", borderColor: "#6366f1" }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/20 text-foreground/70 transition-colors"
                  title={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-8 h-px w-full origin-left bg-gradient-to-r from-transparent via-foreground/20 to-transparent"
        />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-center text-sm text-foreground/60 md:text-left">
            <span className="font-semibold text-foreground">
              Designed & Developed by Vasireddy Sravanthi
            </span>
            <br className="hidden md:block" />
            <span className="text-xs">© {currentYear}. All rights reserved.</span>
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/20 text-foreground/70 hover:border-primary hover:text-primary transition-colors"
            title="Scroll to top"
          >
            <FiArrowUp size={18} className="transition-transform group-hover:-translate-y-1" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
