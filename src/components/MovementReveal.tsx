import { motion } from "framer-motion";

const MovementReveal = () => {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#0B0F14",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "4rem 2rem",
        textAlign: "center",
      }}
    >
      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "2.2rem",
          fontWeight: 300,
          lineHeight: "1.5",
          marginBottom: "1.5rem",
        }}
      >
        you move.
        <br />
        the world responds.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        transition={{ delay: 0.5, duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "1.1rem",
          marginBottom: "4rem",
        }}
      >
        every step leaves a trace.
      </motion.p>

      {/* Animated Path */}
      <motion.svg
        width="300"
        height="300"
        viewBox="0 0 300 300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.path
          d="M50 250 Q150 50 250 200"
          stroke="#00FF88"
          strokeWidth="3"
          fill="transparent"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </motion.svg>
    </section>
  );
};

export default MovementReveal;
