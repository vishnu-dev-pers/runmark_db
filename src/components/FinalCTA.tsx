import { motion } from "framer-motion";
import { useState } from "react";

const FinalCTA = () => {
  const [email, setEmail] = useState("");

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#070B10",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "4rem 2rem",
        textAlign: "center",
      }}
    >
        
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "2.8rem",
          fontWeight: 300,
          marginBottom: "1.5rem",
        }}
      >
        this is your runmark.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        transition={{ delay: 0.4, duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "1.2rem",
          marginBottom: "3rem",
        }}
      >
        mio is ready to grow with you.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        viewport={{ once: true }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <input
          type="email"
          placeholder="your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "14px 16px",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "#0F141B",
            color: "white",
            fontSize: "1rem",
            outline: "none",
          }}
        />

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          style={{
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background:
              "linear-gradient(90deg, #00FF88, #00C96B)",
            color: "#000",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          begin with mio
        </motion.button>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
