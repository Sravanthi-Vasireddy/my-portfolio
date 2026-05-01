import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["About", "#home"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="sticky top-0 z-50 w-full px-4 py-4 md:px-8"
    >
      <nav className="premium-glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-6 py-3">
        <a
          href="#home"
          className="text-gradient text-lg font-bold tracking-widest"
        >
          VS
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm font-medium text-foreground/70 md:flex">
            {links.map(([label, href]) => (
              <li key={label}>
                <motion.a
                  href={href}
                  whileHover={{ y: -2, color: "#6366f1" }}
                  className="transition-colors"
                >
                  {label}
                </motion.a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}
