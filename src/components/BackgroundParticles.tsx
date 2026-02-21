import { motion } from "framer-motion";

const particles = Array.from({ length: 20 });

const BackgroundParticles = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {particles.map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["0%", "100%"],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 15 + i,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: "-10%",
            width: "3px",
            height: "3px",
            borderRadius: "50%",
            background: "#00FF88",
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundParticles;
