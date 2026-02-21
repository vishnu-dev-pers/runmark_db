import { motion } from "framer-motion";
import { useState } from "react";

const FinalInvitation = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      style={{
        textAlign: "center",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      {!submitted ? (
        <>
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
            Walk with me.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "#6B7280",
              marginBottom: "2.5rem",
            }}
          >
            I’m just getting started.
            <br />
            Be there when I grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              style={{
                padding: "14px 16px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "#111827",
                color: "#F5F7FA",
                fontSize: "1rem",
                outline: "none",
              }}
            />

            <button
              onClick={handleSubmit}
              style={{
                padding: "14px 16px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(90deg, #00FF88, #00C2FF)",
                color: "#0B0F14",
                fontSize: "1rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              I’m Ready
            </button>
          </motion.div>
        </>
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontSize: "1.3rem",
            lineHeight: "1.8",
          }}
        >
          I’ll remember that.
          <br />
          See you soon.
        </motion.p>
      )}
    </section>
  );
};

export default FinalInvitation;
