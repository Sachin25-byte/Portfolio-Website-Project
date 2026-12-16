"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function PageIntroOverlay() {
  const [showBar, setShowBar] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowBar(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showBar && (
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-gradient-to-r from-[#1E3A8A] to-[#0D9488]"
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
