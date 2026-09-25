import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// CSS variables keep pointer feedback out of React's render loop.
export function useAmbientMotion() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      reduced ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    let frame = 0;
    const move = (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--pointer-x", `${x * 100}%`);
        element.style.setProperty("--pointer-y", `${y * 100}%`);
        element.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
        element.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);
  return ref;
}
