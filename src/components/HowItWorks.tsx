import { motion } from "framer-motion";

const steps = [
  {
    title: "you move.",
    text: "walk. run. explore.",
  },
  {
    title: "mio remembers.",
    text: "your movement becomes part of your story.",
  },
  {
    title: "your world grows.",
    text: "every path expands your presence.",
  },
];

const HowItWorks = () => {
  return (
    <section
      style={{
        minHeight: "120vh",
        background: "#0F141B",
        padding: "8rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
        
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          fontSize: "2.4rem",
          fontWeight: 300,
          marginBottom: "6rem",
          textAlign: "center",
        }}
      >
        how it works.
      </motion.h2>

      <div
        style={{
          maxWidth: "800px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "6rem",
        }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            style={{
              textAlign: "center",
            }}
          >
            <h3
              style={{
                fontSize: "1.8rem",
                fontWeight: 300,
                marginBottom: "1rem",
              }}
            >
              {step.title}
            </h3>
            <p
              style={{
                opacity: 0.6,
                fontSize: "1.1rem",
              }}
            >
              {step.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
