import { motion } from "framer-motion";

const PhilosophySection = () => {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#0F141B",
        padding: "6rem 2rem",
        textAlign: "center",
      }}
    >
        
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          fontSize: "2.4rem",
          fontWeight: 300,
          marginBottom: "2rem",
        }}
      >
        this isn’t about steps.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        transition={{ delay: 0.4, duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "1.2rem",
          marginBottom: "4rem",
        }}
      >
        it’s about presence.
      </motion.p>

      <div
        style={{
          display: "grid",
          gap: "2.5rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <Feature
          title="memory"
          text="your movement becomes part of you. not just data."
        />
        <Feature
          title="companionship"
          text="mio doesn’t track you. she walks with you."
        />
        <Feature
          title="growth"
          text="every path you take shapes who you become."
        />
      </div>
    </section>
  );
};

const Feature = ({
  title,
  text,
}: {
  title: string;
  text: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    style={{
      background: "rgba(255,255,255,0.03)",
      padding: "2rem",
      borderRadius: "16px",
      border: "1px solid rgba(255,255,255,0.06)",
    }}
  >
    <h3
      style={{
        fontSize: "1.3rem",
        fontWeight: 500,
        marginBottom: "1rem",
      }}
    >
      {title}
    </h3>
    <p style={{ opacity: 0.6 }}>{text}</p>
  </motion.div>
);

export default PhilosophySection;
