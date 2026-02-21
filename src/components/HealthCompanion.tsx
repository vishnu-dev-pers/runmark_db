import { motion } from "framer-motion";

const HealthCompanion = () => {
  return (
    <section
      style={{
        textAlign: "center",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2rem",
          fontWeight: 300,
          marginBottom: "2rem",
        }}
      >
        I care about your movement.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.8",
          color: "#6B7280",
          marginBottom: "3rem",
        }}
      >
        Not like a tracker.
        <br />
        Not like a coach.
        <br />
        Like someone who stays.
      </motion.p>

      {/* Soft Stats Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          borderRadius: "20px",
          padding: "2rem",
          background:
            "linear-gradient(145deg, #0f172a, #0b0f14)",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 0 60px rgba(0,255,136,0.06)",
        }}
      >
        <p
          style={{
            fontSize: "0.9rem",
            color: "#9CA3AF",
            marginBottom: "1rem",
          }}
        >
          Today
        </p>

        <h3
          style={{
            fontSize: "2.5rem",
            fontWeight: 300,
            marginBottom: "0.5rem",
          }}
        >
          3.2 km
        </h3>

        <p
          style={{
            fontSize: "1rem",
            color: "#6B7280",
          }}
        >
          You showed up.
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          marginTop: "3rem",
          fontSize: "1rem",
          color: "#9CA3AF",
        }}
      >
        Some days you run.
        <br />
        Some days you barely move.
        <br />
        I stay.
      </motion.p>
    </section>
  );
};

export default HealthCompanion;
