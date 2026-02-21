import { motion } from "framer-motion";

const MapReveal = () => {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Background Glow Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, rgba(0,255,136,0.08) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: 300,
            marginBottom: "2rem",
          }}
        >
          Your world changes.
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.8",
            color: "#6B7280",
            marginBottom: "2rem",
          }}
        >
          When you walk...
          <br />
          I mark it.
        </p>

        {/* Simulated Map Card */}
        <div
          style={{
            height: "300px",
            borderRadius: "20px",
            background:
              "linear-gradient(145deg, #0f172a, #0b0f14)",
            border: "1px solid rgba(255,255,255,0.05)",
            boxShadow: "0 0 60px rgba(0,255,136,0.08)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Glow Path */}
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "10%",
              width: "80%",
              height: "2px",
              background: "linear-gradient(90deg, transparent, #00FF88, transparent)",
              animation: "glowMove 4s linear infinite",
            }}
          />
        </div>

        <p
          style={{
            marginTop: "2rem",
            fontSize: "1rem",
            color: "#9CA3AF",
          }}
        >
          Not to compete.
          <br />
          Just to remind you —
          <br />
          You were here.
        </p>
      </motion.div>
    </section>
  );
};

export default MapReveal;
