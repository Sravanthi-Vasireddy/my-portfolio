import { motion } from "framer-motion";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Activities", "#activities"],
  ["Contact", "#contact"]
];

function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full px-4 py-4 md:px-8"
    >
      <nav className="glass glow-ring mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 md:px-6">
        <a
          href="#home"
          className="animated-gradient-text text-sm font-semibold uppercase tracking-[0.17em]"
        >
          VS
        </a>
        <ul className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          {links.map(([label, href]) => (
            <li key={label}>
              <motion.a
                href={href}
                whileHover={{ y: -2, scale: 1.04 }}
                transition={{ duration: 0.2 }}
                className="relative transition-colors duration-300 hover:text-white"
              >
                {label}
              </motion.a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}

export default Navbar;
