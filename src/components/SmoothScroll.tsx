import { useEffect } from "react";
import Lenis from "lenis";

const SmoothScroll = () => {
    
  useEffect(() => {
    const lenis = new Lenis({
  duration: 2.2,       
  smoothWheel: true,
//   smoothTouch: true,
});

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    lenis.on("scroll", (e) => {
  console.log("scrolling", e.scroll);
});

    requestAnimationFrame(raf);
  }, []);
  

  return null;
};

export default SmoothScroll;
