import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [visible, setVisible] = useState(false);

  // Position motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Trailing ring with smooth physics
  const springConfig = { damping: 28, stiffness: 400, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable on touch devices (Android, iPhone, iPad)
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      (typeof navigator !== "undefined" && ((navigator.maxTouchPoints || 0) > 0 || ((navigator as any).msMaxTouchPoints || 0) > 0));
    if (isTouch) return;

    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const isInteractive = target.closest("a, button, [role='button'], input, textarea, select");

      if (cursorTarget) {
        setHovered(true);
        setCursorText(cursorTarget.getAttribute("data-cursor") || "");
      } else if (isInteractive) {
        setHovered(true);
        const text = isInteractive.getAttribute("data-cursor") || "View";
        setCursorText(text);
      } else {
        setHovered(false);
        setCursorText("");
      }
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  const ringSize = clicked ? 24 : hovered ? (cursorText ? 76 : 52) : 32;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Trailing Outer Ring with mix-blend-mode: difference */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white flex items-center justify-center pointer-events-none mix-blend-difference"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          width: ringSize,
          height: ringSize,
          backgroundColor: hovered ? "rgba(255, 255, 255, 0.95)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
      >
        {cursorText && (
          <span className="text-[11px] font-mono tracking-widest text-black font-extrabold uppercase select-none px-1">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: cursorText ? 0 : 1,
          scale: clicked ? 0.6 : 1,
        }}
      />
    </div>
  );
};

export default CustomCursor;
