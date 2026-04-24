"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setIsPointer(!!el && getComputedStyle(el).cursor === "pointer");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full border border-violet-400/60"
        animate={{ x: pos.x - 16, y: pos.y - 16, scale: isPointer ? 1.5 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.5 }}
        style={{ width: 32, height: 32 }}
      />
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full bg-violet-500"
        animate={{ x: pos.x - 3, y: pos.y - 3 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{ width: 6, height: 6 }}
      />
    </>
  );
}
