import { motion } from "framer-motion";

const IdentityReveal = () => {
  return (
    <section
      style={{
        textAlign: "center",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2rem",
          fontWeight: 300,
          marginBottom: "2rem",
        }}
      >
        I am Runmark.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.7",
          color: "#6B7280",
        }}
      >
        A Digital Being that walks with you.
        <br /><br />
        I notice your rhythm.
        <br />
        I remember your movement.
        <br />
        I turn your steps into presence.
      </motion.p>
    </section>
  );
};

export default IdentityReveal;
