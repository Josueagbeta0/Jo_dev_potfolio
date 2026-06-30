"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    label: "Langages",
    color: "#6C3AFF",
    icon: "{ }",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python"],
  },
  {
    label: "Frameworks & Libs",
    color: "#3A8BFF",
    icon: "⚛",
    skills: ["React", "Next.js", "Bootstrap", "Expo / React Native", "Laravel (notions)"],
  },
  {
    label: "Base de données",
    color: "#B490FF",
    icon: "🗄",
    skills: ["Supabase", "PostgreSQL", "MySQL"],
  },
  {
    label: "Outils & DevOps",
    color: "#5B8EFF",
    icon: "🛠",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Codex CLI", "Claude Code"],
  },
  {
    label: "Intégrations & API",
    color: "#9B59B6",
    icon: "🔌",
    skills: ["Groq AI", "Moneroo", "Resend", "Mapbox GL", "WebRTC"],
  },
  {
    label: "Design & Média",
    color: "#E74C8B",
    icon: "🎨",
    skills: ["Photoshop", "Canva", "CapCut"],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const skillVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function Competences() {
  return (
    <section
      id="competences"
      style={{
        padding: "100px 24px",
        background: "linear-gradient(180deg, rgba(108,58,255,0.03) 0%, rgba(10,10,15,0) 100%)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "60px" }}
        >
          <p style={{ color: "#6C3AFF", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>
            Compétences
          </p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.2 }}>
            Ma{" "}
            <span style={{ background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              stack technique
            </span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.label}
              variants={cardVariants}
              whileHover={{ borderColor: cat.color + "55", y: -6, boxShadow: `0 16px 48px ${cat.color}12` }}
              style={{
                padding: "28px",
                borderRadius: "18px",
                border: "1px solid rgba(180,144,255,0.1)",
                background: "rgba(255,255,255,0.025)",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Corner glow */}
              <div style={{
                position: "absolute",
                top: -30,
                right: -30,
                width: 100,
                height: 100,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${cat.color}18, transparent 70%)`,
                pointerEvents: "none",
              }} />

              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: "9px",
                  background: `${cat.color}18`,
                  border: `1px solid ${cat.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}>
                  {cat.icon}
                </div>
                <p style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  color: cat.color,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}>
                  {cat.label}
                </p>
              </div>

              <motion.div
                variants={containerVariants}
                style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
              >
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={skillVariants}
                    whileHover={{ scale: 1.08, background: cat.color + "25", borderColor: cat.color + "60", color: "#F0EEFF" }}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: `1px solid ${cat.color}28`,
                      fontSize: "13px",
                      color: "#D0D0E8",
                      fontFamily: "'Inter', sans-serif",
                      cursor: "default",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
