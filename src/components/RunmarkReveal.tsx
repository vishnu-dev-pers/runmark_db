import { motion } from "framer-motion";

const RunmarkReveal = () => {
  return (
    <section
      style={{
        minHeight: "120vh",
        background: "#0B0F14",
        padding: "6rem 2rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          fontSize: "2.5rem",
          fontWeight: 300,
          marginBottom: "1.5rem",
        }}
      >
        this is runmark.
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
        where your movement becomes memory.
      </motion.p>

      {/* Map Grid Background */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "600px",
          margin: "0 auto",
          aspectRatio: "1 / 1",
          background:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        {/* Territory Glow */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,255,136,0.3), transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            filter: "blur(20px)",
          }}
        />

        {/* Path Drawing */}
        <motion.svg
          width="100%"
          height="100%"
          viewBox="0 0 600 600"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <motion.path
            d="M100 500 Q300 100 500 400"
            stroke="#00FF88"
            strokeWidth="4"
            fill="transparent"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: true }}
          />
        </motion.svg>

        {/* Pulsing Checkpoints */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 1.5 }}
          viewport={{ once: true }}
          style={{
            position: "absolute",
            width: "14px",
            height: "14px",
            background: "#00FF88",
            borderRadius: "50%",
            top: "30%",
            left: "40%",
            boxShadow: "0 0 15px #00FF88",
          }}
        />
      </div>
    </section>
  );
};

export default RunmarkReveal;
