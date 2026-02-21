import { motion } from "framer-motion";

const features = [
  {
    title: "travel with you.",
    text: "i can plan your journeys and stay beside you wherever you go.",
  },
  {
    title: "help you eat better.",
    text: "i learn what you like and what your body needs.",
  },
  {
    title: "book what you need.",
    text: "tickets. tables. moments.",
  },
  {
    title: "stay when you’re quiet.",
    text: "sometimes you don’t need tracking. you just need presence.",
  },
];

const BeyondSection = () => {
  return (
    <section
      style={{
        minHeight: "120vh",
        background: "#0B0F14",
        padding: "8rem 2rem",
        textAlign: "center",
      }}
    >
        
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
        i grow with you.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.6 }}
        transition={{ delay: 0.4, duration: 1 }}
        viewport={{ once: true }}
        style={{
          fontSize: "1.2rem",
          marginBottom: "5rem",
        }}
      >
        health is only the beginning.
      </motion.p>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "grid",
          gap: "4rem",
        }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            style={{
              padding: "2rem",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <h3
              style={{
                fontSize: "1.6rem",
                fontWeight: 300,
                marginBottom: "1rem",
              }}
            >
              {feature.title}
            </h3>
            <p style={{ opacity: 0.6, fontSize: "1.05rem" }}>
              {feature.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BeyondSection;
