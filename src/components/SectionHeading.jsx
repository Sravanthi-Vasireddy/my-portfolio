import { motion } from "framer-motion";

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-10"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
        {eyebrow}
      </p>
      <h2 className="animated-gradient-text text-3xl font-semibold md:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeading;
