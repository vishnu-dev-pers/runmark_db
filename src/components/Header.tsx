import { motion } from "framer-motion";
import "../styles/Header.css";

const Header = () => {
  return (
    <motion.header
      className="header"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="header-inner">
        <div className="brand">
          <span className="brand-name">RUNMARK</span>
        </div>

        <div className="powered">
          <span>Powered by</span>
          <span className="mio">Mio</span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
