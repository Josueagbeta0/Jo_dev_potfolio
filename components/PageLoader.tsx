"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress number
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.floor(Math.random() * 8) + 4;
      });
    }, 60);

    // Hide loader after animation completes
    const timer = setTimeout(() => setVisible(false), 2000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Glowing orbs background */}
          <div style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
          }}>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                position: "absolute",
                top: "30%",
                left: "30%",
                width: 400,
                height: 400,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(108,58,255,0.15), transparent 70%)",
                transform: "translate(-50%, -50%)",
              }}
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              style={{
                position: "absolute",
                top: "60%",
                left: "60%",
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(58,139,255,0.12), transparent 70%)",
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <motion.div
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "64px",
                background: "linear-gradient(135deg, #6C3AFF, #B490FF, #3A8BFF, #B490FF, #6C3AFF)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.03em",
              }}
            >
              Josué AGBETA.
            </motion.div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ position: "relative", zIndex: 1, textAlign: "center" }}
          >
            <div className="loader-progress">
              <div className="loader-progress-bar" />
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                marginTop: "12px",
                fontSize: "12px",
                color: "#6B6B80",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.1em",
              }}
            >
              {Math.min(progress, 100)}%
            </motion.p>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              position: "relative",
              zIndex: 1,
              fontSize: "12px",
              color: "#4A4A60",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Bohicon, Bénin 🇧🇯
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
