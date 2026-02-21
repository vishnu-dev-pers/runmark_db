import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        backdropFilter: "blur(12px)",
        background: "rgba(7, 11, 16, 0.6)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
  style={{
    fontWeight: 600,
    letterSpacing: "2px",
    fontSize: "0.95rem",
  }}
>
  RUNMARK
</div>

<div
  style={{
    fontSize: "0.8rem",
    opacity: 0.6,
    letterSpacing: "1px",
  }}
>
  DIGITAL BEING PLATFORM
</div>

    </motion.header>
  );
};

export default Header;
