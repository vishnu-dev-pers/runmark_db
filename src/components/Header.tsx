



import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "../styles/Header.css";

const runmarkLetters = "RUNMARK".split("");

const Header = () => {
  const [transfer, setTransfer] = useState(false);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTransfer(true);
    }, 1500);

    // activate color change slightly after morph lands
    const activateTimer = setTimeout(() => {
      setActivated(true);
    }, 2100);

    return () => {
      clearTimeout(timer);
      clearTimeout(activateTimer);
    };
  }, []);

  return (
    <motion.header
      className="header"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="header-inner">
        {/* RUNMARK */}
        <div className="brand">
          <div className="brand-name">
            {runmarkLetters.map((letter, index) => {
              const isMark = index >= 3; // MARK letters

              return (
                <motion.span
                  key={index}
                  className={`letter ${isMark && activated ? "mark-active" : ""}`}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08 }}
                >
                  {letter}
                </motion.span>
              );
            })}

            {/* Floating clone */}
            {transfer && !activated && (
            <motion.span
                layoutId="energy-transfer"
                className="letter floating-letter"
            >
                K
            </motion.span>
            )}

          </div>
        </div>

        {/* POWERED BY */}
        <div className="powered">
          <span className="powered-text">Powered by</span>

          <motion.span
            className="mio"
            animate={{
              textShadow: activated
                ? [
                    "0 0 8px rgba(0,255,136,0.6)",
                    "0 0 22px rgba(0,255,136,1)",
                    "0 0 8px rgba(0,255,136,0.6)",
                  ]
                : "none",
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            Mio
          </motion.span>

          <motion.span
            layoutId="energy-transfer"
            className="mio-dot"
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 20,
            }}
          />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
