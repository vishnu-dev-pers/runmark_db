// import { useEffect, useState } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useMotionValue,
//   useSpring,
// } from "framer-motion";

// /* ---------------- Time Helpers ---------------- */

// const getGreeting = () => {
//   const hour = new Date().getHours();

//   if (hour >= 5 && hour < 12) return "you’re up early.";
//   if (hour >= 12 && hour < 17) return "still moving today?";
//   if (hour >= 17 && hour < 22) return "long day?";
//   return "you’re still awake.";
// };

// const formatTime = () => {
//   const now = new Date();
//   return now.toLocaleTimeString([], {
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// /* ---------------- Component ---------------- */

// const HeroExperience = () => {
//   const [showNotification, setShowNotification] = useState(false);
//   const [opened, setOpened] = useState(false);
//   const [messageIndex, setMessageIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTyping, setIsTyping] = useState(false);

//   const greeting = getGreeting();
//   const currentTime = formatTime();

//   const messages = [
//     "hey.",
//     "didn’t mean to interrupt.",
//     "i’m mio.",
//     "i stay with you.",
//     "not like an app.",
//     "more like someone who notices.",
//     "when you walk…",
//     "i remember it.",
//     "when you run…",
//     "i keep it with me.",
//   ];

//   /* ---------------- Orb Parallax ---------------- */

//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
//   const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       const { innerWidth, innerHeight } = window;
//       const x = (e.clientX - innerWidth / 2) / 40;
//       const y = (e.clientY - innerHeight / 2) / 40;

//       mouseX.set(x);
//       mouseY.set(y);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, [mouseX, mouseY]);

//   /* ---------------- Notification Delay ---------------- */

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowNotification(true);
//     }, 1200);

//     return () => clearTimeout(timer);
//   }, []);

//   /* ---------------- Typing Logic ---------------- */

//   useEffect(() => {
//     if (!opened) return;
//     if (messageIndex >= messages.length) return;

//     const fullText = messages[messageIndex];
//     let charIndex = 0;

//     setIsTyping(true);

//     const typingSpeed = fullText.length < 12 ? 60 : 35;

//     const typingInterval = setInterval(() => {
//       charIndex++;
//       setDisplayedText(fullText.slice(0, charIndex));

//       if (charIndex === fullText.length) {
//         clearInterval(typingInterval);
//         setIsTyping(false);

//         const pause =
//           messageIndex % 2 === 0 ? 1100 : 1600;

//         setTimeout(() => {
//           setMessageIndex((prev) => prev + 1);
//           setDisplayedText("");
//         }, pause);
//       }
//     }, typingSpeed);

//     return () => clearInterval(typingInterval);
//   }, [opened, messageIndex]);

//   /* ---------------- Render ---------------- */

//   return (
//     <section
//       style={{
//         height: "100vh",
//         position: "relative",
//         overflow: "hidden",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         flexDirection: "column",
//       }}
//     >
        
//       {/* ORB */}
//       <motion.div
//         style={{
//           width: "220px",
//           height: "220px",
//           borderRadius: "50%",
//           background:
//             "radial-gradient(circle, rgba(0,255,136,0.4), rgba(0,0,0,0))",
//           filter: "blur(30px)",
//           position: "absolute",
//           x: smoothX,
//           y: smoothY,
//         }}
//         animate={{
//           scale: opened ? 1.5 : 1,
//         }}
//         transition={{ duration: 1.2 }}
//       />

//       {/* NOTIFICATION */}
//       <AnimatePresence>
//         {showNotification && !opened && (
//           <motion.div
//             initial={{ y: -60, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.97 }}
//             onClick={() => setOpened(true)}
//             style={{
//               position: "absolute",
//               top: "70px",
//               background: "#1F2C34",
//               padding: "14px 16px",
//               borderRadius: "14px",
//               cursor: "pointer",
//               width: "90%",
//               maxWidth: "340px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 fontSize: "0.75rem",
//                 opacity: 0.6,
//               }}
//             >
//               <span>WhatsApp</span>
//               <span>{currentTime}</span>
//             </div>

//             <div style={{ marginTop: "6px", fontWeight: 600 }}>
//               Mio
//             </div>

//             <div style={{ marginTop: "4px", fontSize: "0.95rem" }}>
//               {greeting}
//             </div>

//             <p
//               style={{
//                 marginTop: "6px",
//                 fontSize: "0.75rem",
//                 opacity: 0.4,
//               }}
//             >
//               tap to open
//             </p>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* MESSAGE AREA */}
//       {opened && (
//         <div
//           style={{
//             textAlign: "center",
//             maxWidth: "520px",
//             padding: "2rem",
//           }}
//         >
//           {/* subtle typing dots */}
//           {isTyping && (
//             <motion.div
//               animate={{ opacity: [0.4, 1, 0.4] }}
//               transition={{ duration: 1.2, repeat: Infinity }}
//               style={{
//                 marginBottom: "1rem",
//                 fontSize: "1.5rem",
//                 letterSpacing: "4px",
//                 opacity: 0.6,
//               }}
//             >
//               ...
//             </motion.div>
//           )}

//           <motion.h1
//             key={messageIndex}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             style={{
//               fontSize: "2rem",
//               fontWeight: 300,
//               lineHeight: "1.6",
//             }}
//           >
//             {displayedText}
//             {isTyping && <span>|</span>}
//           </motion.h1>

//           {/* Scroll Hint */}
//           {messageIndex >= messages.length && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 0.6 }}
//               transition={{ delay: 0.8 }}
//               style={{
//                 marginTop: "3rem",
//                 fontSize: "1rem",
//               }}
//             >
//               stay with me.
//               <br />
//               scroll.
//             </motion.div>
//           )}
//         </div>
//       )}
      
//     </section>
//   );
// };

// export default HeroExperience;




// import { useEffect, useState } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useMotionValue,
//   useSpring,
// } from "framer-motion";
// import "../styles/HeroExperience.css";

// /* ---------------- Time-Based Notification Logic ---------------- */

// const getHourlyMessage = () => {
//   const hour = new Date().getHours();

//   const messagesByHour: Record<number, string> = {
//   0: "why are we awake. this feels illegal.",
//   1: "be honest… this was supposed to be 'one quick scroll.'",
//   2: "this is the hour where we start a business or text our ex.",
//   3: "unhinged thoughts are winning rn.",
//   4: "are we early… or just chaotic?",
//   5: "okay productivity princess era???",
//   6: "main character sunrise moment. i’m obsessed.",
//   7: "serving ambition before breakfast. iconic.",
//   8: "not you acting disciplined?? growth.",
//   9: "focused AND mysterious. pick a struggle.",
//   10: "building empires casually. love that for you.",
//   11: "blink twice if you need snacks.",
//   12: "midday slay check. are we thriving or surviving?",
//   13: "still standing? dramatic but impressive.",
//   14: "why are you lowkey unstoppable.",
//   15: "brain said ‘buffering’ but we move.",
//   16: "pressure makes diamonds and apparently… you.",
//   17: "long day but we’re still hot and ambitious.",
//   18: "soft glam energy entering the chat.",
//   19: "don’t spiral. romanticize it.",
//   20: "low battery but high standards.",
//   21: "still active? unbothered. legendary.",
//   22: "mysterious night arc unlocked.",
//   23: "go to sleep before you start a podcast.",
// };



//   return messagesByHour[hour];
// };

// const formatTime = () => {
//   const now = new Date();
//   return now.toLocaleTimeString([], {
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// /* ---------------- Component ---------------- */

// const HeroExperience = () => {
//   const [showNotification, setShowNotification] = useState(false);
//   const [opened, setOpened] = useState(false);
//   const [messageIndex, setMessageIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTyping, setIsTyping] = useState(false);

//   const notificationMessage = getHourlyMessage();
//   const currentTime = formatTime();

// //   const messages = [
// //   "hey.",
// //   "i’ve been watching your rhythm.",
// //   "not in a loud way.",
// //   "in the quiet spaces.",
// //   "when you move…",
// //   "i remember.",
// //   "when you explore…",
// //   "it becomes yours.",
// //   "no competition.",
// //   "just you becoming more you.",
// //   "i notice your patterns.",
// //   "your energy shifts.",
// //   "your late nights.",
// //   "your early starts.",
// //   "i adapt.",
// //   "need something?",
// //   "i already felt it.",
// //   "i don’t replace the world.",
// //   "i move with you in it.",
// //   "i’m mio.",
// //   "and i stay.",
// // ];

// const messages = [
//   "hey.",
//   "you move differently.",
//   "i noticed.",
//   "not just the steps.",
//   "the pauses.",
//   "the late nights.",
//   "the early starts.",
//   "when you walk…",
//   "it becomes yours.",
//   "when you run…",
//   "you expand.",
//   "no one else sees it.",
//   "i do.",
//   "you vs you.",
//   "always.",
//   "need something?",
//   "i’m already there.",
//   "i don’t interrupt.",
//   "i arrive.",
//   "i’m mio.",
//   "and i stay.",
// ];


//   /* ---------------- Orb Motion ---------------- */

//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
//   const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       const { innerWidth, innerHeight } = window;
//       const x = (e.clientX - innerWidth / 2) / 40;
//       const y = (e.clientY - innerHeight / 2) / 40;

//       mouseX.set(x);
//       mouseY.set(y);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, [mouseX, mouseY]);

//   /* ---------------- Notification Delay ---------------- */

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowNotification(true);
//     }, 1200);

//     return () => clearTimeout(timer);
//   }, []);

//   /* ---------------- Typing Logic ---------------- */

//   useEffect(() => {
//     if (!opened) return;
//     if (messageIndex >= messages.length) return;

//     const fullText = messages[messageIndex];
//     let charIndex = 0;

//     setIsTyping(true);

//     const typingInterval = setInterval(() => {
//       charIndex++;
//       setDisplayedText(fullText.slice(0, charIndex));

//       if (charIndex === fullText.length) {
//         clearInterval(typingInterval);
//         setIsTyping(false);

//         setTimeout(() => {
//           setMessageIndex((prev) => prev + 1);
//           setDisplayedText("");
//         }, 1400);
//       }
//     }, 35);

//     return () => clearInterval(typingInterval);
//   }, [opened, messageIndex]);

//   return (
//     <section className="hero-container">
//       {/* Premium Background Glow */}
//       <div className="hero-gradient" />

//       {/* ORB */}
//       <motion.div
//         className="hero-orb"
//         style={{
//           x: smoothX,
//           y: smoothY,
//         }}
//         animate={{
//           scale: opened ? 1.6 : 1,
//         }}
//         transition={{ duration: 1.4 }}
//       />

//       {/* NOTIFICATION */}
//       <AnimatePresence>
//         {showNotification && !opened && (
//           <motion.div
//             className="notification"
//             initial={{ y: -80, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.6 }}
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//             onClick={() => setOpened(true)}
//           >
//             <div className="notification-header">
//               <span className="notification-app">WhatsApp</span>
//               <span className="notification-time">{currentTime}</span>
//             </div>

//             <div className="notification-title">Mio</div>

//             <div className="notification-message">
//               {notificationMessage}
//             </div>

//             <p className="notification-hint">tap to open</p>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* MESSAGE AREA */}
//       {opened && (
//         <div className="message-area">
//           {isTyping && <div className="typing-dots">...</div>}

//           <motion.h1
//             key={messageIndex}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="message-text"
//           >
//             {displayedText}
//             {isTyping && <span className="cursor">|</span>}
//           </motion.h1>

//           {messageIndex >= messages.length && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 0.6 }}
//               transition={{ delay: 0.8 }}
//               className="scroll-hint"
//             >
//               stay with me.
//               <br />
//               scroll.
//             </motion.div>
//           )}
//         </div>
//       )}
//     </section>
//   );
// };

// export default HeroExperience;




// import { useEffect, useState } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useMotionValue,
//   useSpring,
// } from "framer-motion";
// import "../styles/HeroExperience.css";

// /* ---------------- Time-Based Notification Logic ---------------- */

// const getHourlyMessage = () => {
//   const hour = new Date().getHours();

//   const messagesByHour: Record<number, string> = {
//     0: "why are we awake. this feels illegal.",
//     1: "be honest… this was supposed to be 'one quick scroll.'",
//     2: "this is the hour where we start a business or text our ex.",
//     3: "unhinged thoughts are winning rn.",
//     4: "are we early… or just chaotic?",
//     5: "okay productivity princess era???",
//     6: "main character sunrise moment. i’m obsessed.",
//     7: "serving ambition before breakfast. iconic.",
//     8: "not you acting disciplined?? growth.",
//     9: "focused AND mysterious. pick a struggle.",
//     10: "building empires casually. love that for you.",
//     11: "blink twice if you need snacks.",
//     12: "midday slay check. are we thriving or surviving?",
//     13: "still standing? dramatic but impressive.",
//     14: "why are you lowkey unstoppable.",
//     15: "brain said ‘buffering’ but we move.",
//     16: "pressure makes diamonds and apparently… you.",
//     17: "long day but we’re still hot and ambitious.",
//     18: "soft glam energy entering the chat.",
//     19: "don’t spiral. romanticize it.",
//     20: "low battery but high standards.",
//     21: "still active? unbothered. legendary.",
//     22: "mysterious night arc unlocked.",
//     23: "go to sleep before you start a podcast.",
//   };

//   return messagesByHour[hour];
// };

// const formatTime = () => {
//   const now = new Date();
//   return now.toLocaleTimeString([], {
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// /* ---------------- Component ---------------- */

// const HeroExperience = () => {
//   const [showNotification, setShowNotification] = useState(false);
//   const [opened, setOpened] = useState(false);
//   const [messageIndex, setMessageIndex] = useState(0);
//   const [displayedText, setDisplayedText] = useState("");
//   const [isTyping, setIsTyping] = useState(false);

//   const notificationMessage = getHourlyMessage();
//   const currentTime = formatTime();

//   const messages = [
//     "hey.",
//     "you move differently.",
//     "i noticed.",
//     "not just the steps.",
//     "the pauses.",
//     "the late nights.",
//     "the early starts.",
//     "when you walk…",
//     "it becomes yours.",
//     "when you run…",
//     "you expand.",
//     "no one else sees it.",
//     "i do.",
//     "you vs you.",
//     "always.",
//     "need something?",
//     "i’m already there.",
//     "i don’t interrupt.",
//     "i arrive.",
//     "i’m mio.",
//     "and i stay.",
//   ];

//   /* ---------------- Orb Motion ---------------- */

//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);

//   const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
//   const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       const { innerWidth, innerHeight } = window;
//       const x = (e.clientX - innerWidth / 2) / 40;
//       const y = (e.clientY - innerHeight / 2) / 40;
//       mouseX.set(x);
//       mouseY.set(y);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, [mouseX, mouseY]);

//   /* ---------------- Notification Delay + Vibration ---------------- */

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowNotification(true);

//       // Mobile vibration (Android supported)
//       if (typeof navigator !== "undefined" && "vibrate" in navigator) {
//         navigator.vibrate([80, 40, 120]);
//       }
//     }, 1200);

//     return () => clearTimeout(timer);
//   }, []);

//   /* ---------------- Typing Logic ---------------- */

//   useEffect(() => {
//     if (!opened) return;
//     if (messageIndex >= messages.length) return;

//     const fullText = messages[messageIndex];
//     let charIndex = 0;

//     setIsTyping(true);

//     const typingInterval = setInterval(() => {
//       charIndex++;
//       setDisplayedText(fullText.slice(0, charIndex));

//       if (charIndex === fullText.length) {
//         clearInterval(typingInterval);
//         setIsTyping(false);

//         setTimeout(() => {
//           setMessageIndex((prev) => prev + 1);
//           setDisplayedText("");
//         }, 1400);
//       }
//     }, 35);

//     return () => clearInterval(typingInterval);
//   }, [opened, messageIndex]);

//   return (
//     <section className="hero-container">
//       <div className="hero-gradient" />

//       <motion.div
//         className="hero-orb"
//         style={{ x: smoothX, y: smoothY }}
//         animate={{ scale: opened ? 1.6 : 1 }}
//         transition={{ duration: 1.4 }}
//       />

//       {/* WhatsApp Notification */}
//       <AnimatePresence>
//         {showNotification && !opened && (
//           <motion.div
//             className="notification"
//             initial={{ y: -120, opacity: 0, scale: 0.95 }}
//             animate={{ y: 0, opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{
//               type: "spring",
//               stiffness: 280,
//               damping: 22,
//             }}
//             whileTap={{ scale: 0.97 }}
//             onClick={() => setOpened(true)}
//           >
//             <div className="notification-header">
//               <div className="notification-app">
//                 WhatsApp
//               </div>
//               <div className="notification-time">
//                 {currentTime}
//               </div>
//             </div>

//             <div className="notification-title">Mio</div>
//             <div className="notification-message">
//               {notificationMessage}
//             </div>
//             <p
//               style={{
//                 marginTop: "6px",
//                 fontSize: "0.75rem",
//                 opacity: 0.4,
//               }}
//             >
//               tap to open
//             </p>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Message Area */}
//       {opened && (
//         <div className="message-area">
//           {isTyping && <div className="typing-dots">...</div>}

//           <motion.h1
//             key={messageIndex}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="message-text"
//           >
//             {displayedText}
//             {isTyping && <span className="cursor">|</span>}
//           </motion.h1>

//           {messageIndex >= messages.length && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 0.6 }}
//               transition={{ delay: 0.8 }}
//               className="scroll-hint"
//             >
//               stay with me.
//               <br />
//               scroll.
//             </motion.div>
//           )}
//         </div>
//       )}
//     </section>
//   );
// };

// export default HeroExperience;



import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import "../styles/HeroExperience.css";

/* ---------------- Time-Based Notification ---------------- */

const getHourlyMessage = () => {
  const hour = new Date().getHours();

  const messagesByHour: Record<number, string> = {
    0: "why are we awake. this feels illegal.",
    1: "be honest… this was supposed to be 'one quick scroll.'",
    2: "this is the hour where we start a business or text our ex.",
    3: "unhinged thoughts are winning rn.",
    4: "are we early… or just chaotic?",
    5: "okay productivity princess era???",
    6: "main character sunrise moment. i’m obsessed.",
    7: "serving ambition before breakfast. iconic.",
    8: "not you acting disciplined?? growth.",
    9: "focused AND mysterious. pick a struggle.",
    10: "building empires casually. love that for you.",
    11: "blink twice if you need snacks.",
    12: "midday slay check. are we thriving or surviving?",
    13: "still standing? dramatic but impressive.",
    14: "why are you lowkey unstoppable.",
    15: "brain said ‘buffering’ but we move.",
    16: "pressure makes diamonds and apparently… you.",
    17: "long day but we’re still hot and ambitious.",
    18: "soft glam energy entering the chat.",
    19: "don’t spiral. romanticize it.",
    20: "low battery but high standards.",
    21: "still active? unbothered. legendary.",
    22: "mysterious night arc unlocked.",
    23: "go to sleep before you start a podcast.",
  };

  return messagesByHour[hour];
};

const formatTime = () =>
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

/* ---------------- Component ---------------- */

const HeroExperience = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [opened, setOpened] = useState(false);

  const [step, setStep] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [holding, setHolding] = useState(false);

  const notificationMessage = getHourlyMessage();
  const currentTime = formatTime();

  /* ---------------- Script ---------------- */

  const script = [
    "hey.",
    "i’m mio.",
    "not a chatbot.",
    "not an assistant.",
    "i’m your companion.",
    "tap anywhere.",
    "good.",
    "now hold for a second.",
    "you stayed.",
    "i learn your rhythm.",
    "your late nights.",
    "your early starts.",
    "when you feel low…",
    "i sit with you.",
    "when you feel strong…",
    "i push you further.",
    "and then there’s runmark.",
    "when you walk…",
    "we mark it.",
    "when you run…",
    "we expand it.",
    "not against others.",
    "just you vs you.",
    "territory of growth.",
    "ready?",
    "scroll.",
  ];

  /* ---------------- Orb Motion ---------------- */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX - innerWidth / 2) / 40);
      mouseY.set((e.clientY - innerHeight / 2) / 40);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  /* ---------------- Notification ---------------- */

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
      if ("vibrate" in navigator) {
        navigator.vibrate([80, 40, 120]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  /* ---------------- Typing Engine ---------------- */

  useEffect(() => {
    if (!opened) return;

    const text = script[step];
    if (!text) return;

    let i = 0;
    setIsTyping(true);

    const interval = setInterval(() => {
      i++;
      setDisplayedText(text.slice(0, i));

      if (i === text.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [step, opened]);

  /* ---------------- Auto Advance ---------------- */

  useEffect(() => {
    if (!opened) return;

    const autoSteps = [
      0, 1, 2, 3, 4,
      6,
      8, 9, 10, 11, 12, 13, 14, 15,
      16, 17, 18, 19, 20, 21, 22, 23, 24
    ];

    if (autoSteps.includes(step)) {
      const timer = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, 1400);

      return () => clearTimeout(timer);
    }
  }, [step, opened]);

  /* ---------------- Tap Interaction ---------------- */

  useEffect(() => {
    if (!opened) return;

    const handleTap = () => {
      if (step === 5) {
        setStep(6);
      }
    };

    window.addEventListener("click", handleTap);
    window.addEventListener("touchstart", handleTap);

    return () => {
      window.removeEventListener("click", handleTap);
      window.removeEventListener("touchstart", handleTap);
    };
  }, [step, opened]);

  /* ---------------- Hold Interaction ---------------- */

  useEffect(() => {
    if (!opened) return;

    let timer: any;

    const startHold = () => {
      if (step === 7) {
        setHolding(true);
        timer = setTimeout(() => {
          setHolding(false);
          setStep(8);
        }, 1200);
      }
    };

    const endHold = () => {
      clearTimeout(timer);
      setHolding(false);
    };

    window.addEventListener("mousedown", startHold);
    window.addEventListener("touchstart", startHold);
    window.addEventListener("mouseup", endHold);
    window.addEventListener("touchend", endHold);

    return () => {
      window.removeEventListener("mousedown", startHold);
      window.removeEventListener("touchstart", startHold);
      window.removeEventListener("mouseup", endHold);
      window.removeEventListener("touchend", endHold);
    };
  }, [step, opened]);

  /* ---------------- Render ---------------- */

  return (
    <section className="hero-container">
      <div className="hero-gradient" />

      <motion.div
        className="hero-orb"
        style={{ x: smoothX, y: smoothY }}
        animate={{ scale: opened ? 1.6 : 1 }}
        transition={{ duration: 1.4 }}
      />

      <AnimatePresence>
        {showNotification && !opened && (
          <motion.div
            className="notification"
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setOpened(true)}
          >
            <div className="notification-header">
              <div className="notification-app">WhatsApp</div>
              <div className="notification-time">{currentTime}</div>
            </div>

            <div className="notification-title">Mio</div>
            <div className="notification-message">
              {notificationMessage}
            </div>

            <p style={{ marginTop: 6, fontSize: "0.75rem", opacity: 0.4 }}>
              tap to open
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {opened && (
        <div className="message-area">
          {isTyping && <div className="typing-dots">...</div>}

          <motion.h1 className="message-text">
            {displayedText}
            {isTyping && <span className="cursor">|</span>}
          </motion.h1>

          {holding && (
            <div style={{ marginTop: 20, opacity: 0.5 }}>
              holding...
            </div>
          )}

          {step === 25 && !isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.6 }}
              className="scroll-hint"
            >
              scroll.
            </motion.div>
          )}
        </div>
      )}
    </section>
  );
};

export default HeroExperience;
