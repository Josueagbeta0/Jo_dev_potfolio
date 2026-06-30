"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, Mail, MessageCircle, ArrowDown, ChevronRight, FileText } from "lucide-react";

const TYPING_STRINGS = [
  "Développeur Fullstack",
  "Designer Graphique",
  "Freelance · Bénin 🇧🇯",
  "Next.js · React Native",
  "Passionné par la tech et l'IA",
];

function useTypingEffect(strings: string[], speed = 70, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");
  const charRef = useRef(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (charRef.current < strings[index].length) {
        timeout = setTimeout(() => {
          setDisplayed(strings[index].slice(0, charRef.current + 1));
          charRef.current++;
        }, speed);
      } else {
        setPhase("pausing");
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("erasing"), pause);
    } else {
      if (charRef.current > 0) {
        timeout = setTimeout(() => {
          charRef.current--;
          setDisplayed(strings[index].slice(0, charRef.current));
        }, speed / 2);
      } else {
        setIndex((i) => (i + 1) % strings.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [phase, displayed, index, strings, speed, pause]);

  return displayed;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const typedText = useTypingEffect(TYPING_STRINGS);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouse);

    // Particules constellation — plus nombreuses et réactives
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 0.3,
      opacity: Math.random() * 0.7 + 0.2,
      hue: Math.random() > 0.5 ? 260 : 220, // violet ou bleu
    }));

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      // Glow ambiant animé
      const cx1 = canvas.width * (0.3 + 0.05 * Math.sin(time));
      const cy1 = canvas.height * (0.4 + 0.04 * Math.cos(time * 0.7));
      const grd = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, canvas.width * 0.55);
      grd.addColorStop(0, "rgba(108,58,255,0.10)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx2 = canvas.width * (0.72 + 0.04 * Math.cos(time * 0.8));
      const cy2 = canvas.height * (0.6 + 0.03 * Math.sin(time));
      const grd2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, canvas.width * 0.45);
      grd2.addColorStop(0, "rgba(58,139,255,0.08)");
      grd2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grd2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Mouse attraction (renforcée)
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (1 - dist / 200) * 0.00008;
          p.vx += dx * force;
          p.vy += dy * force;
        }
        // Speed limit
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 1.5) { p.vx *= 1.5 / speed; p.vy *= 1.5 / speed; }
        p.vx *= 0.999;
        p.vy *= 0.999;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
        ctx.fill();
      });

      // Lignes constellation
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            const alpha = 0.18 * (1 - d / 130);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108,58,255,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  const scrollDown = () => {
    document.querySelector("#apropos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: "820px",
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "999px",
            border: "1px solid rgba(180,144,255,0.3)",
            background: "rgba(108,58,255,0.1)",
            fontSize: "13px",
            color: "#B490FF",
            marginBottom: "28px",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
          Disponible pour vos projets web & mobile
        </motion.div>

        {/* Nom */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, type: "spring", stiffness: 80 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(44px, 7vw, 84px)",
            fontWeight: 700,
            lineHeight: 1.08,
            marginBottom: "20px",
            letterSpacing: "-0.03em",
          }}
        >
          Bonjour, je suis{" "}
          <span className="shimmer-text">
            Josué Arthur
          </span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: "clamp(18px, 3vw, 26px)",
            color: "#8B8BA0",
            marginBottom: "20px",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            minHeight: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2px",
          }}
        >
          <span style={{ color: "#D0D0E8" }}>{typedText}</span>
          <span style={{
            display: "inline-block",
            width: "2px",
            height: "1.1em",
            background: "#B490FF",
            marginLeft: "2px",
            animation: "blink 1s step-end infinite",
            verticalAlign: "text-bottom",
          }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: "15px",
            color: "#6B6B80",
            marginBottom: "40px",
            fontFamily: "'Inter', sans-serif",
            maxWidth: "520px",
            margin: "0 auto 44px",
            lineHeight: 1.8,
          }}
        >
          Développeur passionné, je transforme des idées en produits web & mobile.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "48px" }}
        >
          <motion.a
            href="#projets"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(108,58,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "14px 32px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)",
              color: "white",
              textDecoration: "none",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.3s ease",
            }}
          >
            Voir mes projets <ChevronRight size={16} />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, borderColor: "rgba(180,144,255,0.7)", background: "rgba(180,144,255,0.08)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "14px 32px",
              borderRadius: "12px",
              background: "transparent",
              border: "1px solid rgba(180,144,255,0.35)",
              color: "#B490FF",
              textDecoration: "none",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              display: "inline-block",
              transition: "all 0.3s ease",
            }}
          >
            Me contacter
          </motion.a>
          <motion.a
            href="https://drive.google.com/file/d/15YH-TZAs8sc0KVBh06cFWXFEz0G67aMU/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, borderColor: "rgba(180,144,255,0.7)", background: "rgba(180,144,255,0.08)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "14px 32px",
              borderRadius: "12px",
              background: "transparent",
              border: "1px solid rgba(180,144,255,0.35)",
              color: "#F0EEFF",
              textDecoration: "none",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.3s ease",
            }}
          >
            <FileText size={16} /> Mon CV
          </motion.a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          style={{ display: "flex", gap: "12px", justifyContent: "center" }}
        >
          {[
            { icon: <GitFork size={18} />, href: "https://github.com/Josueagbeta0", label: "GitHub" },
            { icon: <Mail size={18} />, href: "mailto:josueagbeta@gmail.com", label: "Email" },
            { icon: <MessageCircle size={18} />, href: "https://wa.me/22960254934", label: "WhatsApp" },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, borderColor: "rgba(180,144,255,0.6)", background: "rgba(108,58,255,0.15)", boxShadow: "0 0 20px rgba(108,58,255,0.3)" }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: 46,
                height: 46,
                borderRadius: "12px",
                border: "1px solid rgba(180,144,255,0.2)",
                background: "rgba(255,255,255,0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#8B8BA0",
                transition: "all 0.2s ease",
                textDecoration: "none",
              }}
              title={s.label}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll down */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.2, y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" } }}
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          color: "#6B6B80",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          fontSize: "10px",
          fontFamily: "'Inter', sans-serif",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        <span>Scroll</span>
        <ArrowDown size={16} />
      </motion.button>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
