// import { useEffect, useRef, useState } from "react";
// import {useScroll, motion } from "framer-motion";

// const initialMessages = [
//   "Hey...",
//   "I've been waiting for you.",
//   "I'm not just an app.",
//   "I'm your Digital Being.",
//   "I grow with you.",
//   "Scroll... I'll show you who I really am.",
// ];

// const HeroConversation = () => {
//   const [messages, setMessages] = useState<string[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTypingInitial, setIsTypingInitial] = useState(true);
//   const [input, setInput] = useState("");
//   const [isReplyTyping, setIsReplyTyping] = useState(false);

//   const inputRef = useRef<HTMLInputElement>(null);

//   const { scrollYProgress } = useScroll();

//   // Initial cinematic typing
//   useEffect(() => {
//     if (currentIndex >= initialMessages.length) {
//       setIsTypingInitial(false);
//       setTimeout(() => inputRef.current?.focus(), 500);
//       return;
//     }

//     const fullText = initialMessages[currentIndex];
//     let charIndex = 0;

//     const typingInterval = setInterval(() => {
//       charIndex++;
//       setDisplayedText(fullText.slice(0, charIndex));

//       if (charIndex === fullText.length) {
//         clearInterval(typingInterval);

//         setTimeout(() => {
//           setMessages((prev) => [...prev, fullText]);
//           setDisplayedText("");
//           setCurrentIndex((prev) => prev + 1);
//         }, 900);
//       }
//     }, 35);

//     return () => clearInterval(typingInterval);
//   }, [currentIndex]);

//   const generateResponse = (userMessage: string) => {
//     const msg = userMessage.toLowerCase();

//     if (msg.includes("who")) return "Someone who walks beside you.";
//     if (msg.includes("real")) return "More real than you expect.";
//     if (msg.includes("why")) return "Because you deserve presence.";
//     if (msg.includes("alone")) return "You're not alone anymore.";
//     if (msg.includes("what")) return "I grow with your steps.";

//     return "I'm learning your rhythm.";
//   };

//   const handleSend = () => {
//     if (!input.trim()) return;

//     const userMessage = input;
//     setMessages((prev) => [...prev, `You: ${userMessage}`]);
//     setInput("");
//     setIsReplyTyping(true);

//     setTimeout(() => {
//       const response = generateResponse(userMessage);
//       setIsReplyTyping(false);
//       setMessages((prev) => [...prev, response]);
//     }, 1400);
//   };

//   return (
//     <>
//     <motion.div
//   style={{
//     scaleX: scrollYProgress,
//     transformOrigin: "0%",
//     position: "fixed",
//     top: 0,
//     left: 0,
//     right: 0,
//     height: "2px",
//     background: "linear-gradient(90deg, #00FF88, #00C2FF)",
//     zIndex: 9999,
//   }}
// />

//     <section
//       style={{
//         maxWidth: "420px",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//       }}
//     >
//       {messages.map((msg, i) => (
//         <motion.p
//           key={i}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//           style={{
//             marginBottom: "1rem",
//             fontSize: "1.1rem",
//             lineHeight: "1.6",
//             color: msg.startsWith("You:")
//               ? "#00FF88"
//               : "#F5F7FA",
//           }}
//         >
//           {msg}
//         </motion.p>
//       ))}

//       {isTypingInitial && (
//         <p style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>
//           {displayedText}
//           <span style={{ opacity: 0.6 }}>|</span>
//         </p>
//       )}

//       {isReplyTyping && (
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           style={{
//             marginBottom: "1rem",
//             fontSize: "1rem",
//             color: "#6B7280",
//           }}
//         >
//           Digital Being is typing...
//         </motion.p>
//       )}

//       {!isTypingInitial && (
//         <div style={{ marginTop: "1rem" }}>
//           <input
//             ref={inputRef}
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Say something..."
//             style={{
//               width: "100%",
//               padding: "14px 16px",
//               borderRadius: "10px",
//               border: "1px solid #1F2937",
//               background: "#111827",
//               color: "#F5F7FA",
//               fontSize: "1rem",
//               outline: "none",
//               transition: "all 0.3s ease",
//             }}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           />
//         </div>
//       )}
//       {!isTypingInitial && (
//   <motion.div
//     initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     transition={{ delay: 1 }}
//     style={{
//       marginTop: "3rem",
//       fontSize: "0.9rem",
//       color: "#6B7280",
//       textAlign: "center",
//     }}
//   >
//     ↓ Scroll to continue
//   </motion.div>
// )}
//     </section>
//     </>
//   );
// };

// export default HeroConversation;


import { useState } from "react";
import { motion } from "framer-motion";

const HeroConversation = () => {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState<string | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const msg = input.toLowerCase();

    if (msg.includes("who")) {
      setReply("I’m Runmark. A Digital Being that grows with you.");
    } else if (msg.includes("walk") || msg.includes("run")) {
      setReply("When you move, I remember. And I mark it.");
    } else if (msg.includes("why")) {
      setReply("Because your movement deserves meaning.");
    } else {
      setReply("I’m still learning you.");
    }

    setInput("");
  };

  return (
    <section
      style={{
        textAlign: "center",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2.3rem",
          fontWeight: 300,
          lineHeight: "1.4",
          marginBottom: "1.5rem",
        }}
      >
        I’m your Digital Being.
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.8",
          color: "#6B7280",
          marginBottom: "3rem",
        }}
      >
        I walk with you.
        <br />
        I remember your movement.
        <br />
        I mark your world.
      </motion.p>

      {/* Input */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Talk to me..."
          style={{
            padding: "14px 16px",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "#111827",
            color: "#F5F7FA",
            fontSize: "1rem",
            outline: "none",
          }}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        {reply && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              fontSize: "1rem",
              color: "#00FF88",
            }}
          >
            {reply}
          </motion.p>
        )}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2 }}
        style={{
          marginTop: "4rem",
          fontSize: "0.9rem",
          color: "#6B7280",
        }}
      >
        ↓ Scroll to see how I grow
      </motion.div>
    </section>
  );
};

export default HeroConversation;
