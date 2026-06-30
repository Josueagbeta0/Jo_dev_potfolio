"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, Zap, Globe, Users } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: 3, suffix: "+", label: "Stages réalisés" },
  { value: 10, suffix: "+", label: "Projets livrés" },
  { value: 63, suffix: "K+", label: "Lignes de code (KAZA)" },
  { value: 5, suffix: "", label: "Langues parlées" },
];

const traits = [
  { icon: <Code2 size={20} />, title: "Développeur Fullstack", desc: "Web et mobile, du backend à l'interface utilisateur." },
  { icon: <Zap size={20} />, title: "Orienté résultats", desc: "Des projets concrets, testés et déployés en production." },
  { icon: <Globe size={20} />, title: "Vision africaine", desc: "Je construis pour les besoins réels du marché béninois et africain." },
  { icon: <Users size={20} />, title: "Esprit entrepreneurial", desc: "Fondateur de Neodigital, boutique de produits numériques." },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const steps = 40;
    const step = value / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, value]);

  return (
    <p
      ref={ref}
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: "32px",
        background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {count}{suffix}
    </p>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function APropos() {
  return (
    <section
      id="apropos"
      style={{
        padding: "100px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {/* Label */}
        <p style={{ color: "#6C3AFF", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>
          À propos
        </p>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, marginBottom: "40px", lineHeight: 1.2 }}>
          Passionné par le code,{" "}
          <span style={{ background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ancré dans le réel
          </span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "48px", alignItems: "start" }}>
          {/* Texte + Avatar */}
          <div>
            <p style={{ color: "#8B8BA0", lineHeight: 1.85, fontSize: "15px", marginBottom: "16px" }}>
              Je suis <strong style={{ color: "#F0EEFF" }}>Agbeta Sedjlo Josué Arthur</strong>, développeur web fullstack basé à Bohicon, Bénin. Étudiant en Licence Professionnelle Systèmes Informatiques & Logiciel à l'Institut Les Cours Sonou, je combine formation académique et projets réels depuis 2024.
            </p>
            <p style={{ color: "#8B8BA0", lineHeight: 1.85, fontSize: "15px", marginBottom: "16px" }}>
              Mon projet de fin d'études, <strong style={{ color: "#B490FF" }}>KAZA</strong>, est une plateforme de location immobilière fullstack (web + mobile) avec paiement Mobile Money, IA, cartographie interactive et chat temps réel — déployée en production au Bénin.
            </p>
            <p style={{ color: "#8B8BA0", lineHeight: 1.85, fontSize: "15px" }}>
              En parallèle, je gère <strong style={{ color: "#B490FF" }}>Neodigital</strong>, une boutique de produits numériques ciblant le marché francophone africain.
            </p>

            {/* Avatar animé */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                marginTop: "36px",
                width: "280px",
                height: "315px",
                borderRadius: "20px",
                border: "2px solid rgba(180,144,255,0.3)",
                position: "relative",
                animation: "glow-pulse 3s ease-in-out infinite",
              }}
            >
              {/* Glow ring */}
              <div style={{
                position: "absolute",
                inset: -4,
                borderRadius: "24px",
                border: "1px solid rgba(108,58,255,0.25)",
                animation: "pulse-ring 2.5s ease-in-out infinite",
              }} />
              
              {/* Photo */}
              <div style={{ width: "100%", height: "100%", borderRadius: "18px", overflow: "hidden", position: "relative" }}>
                <Image 
                  src="/photo.jpg" 
                  alt="Josué Arthur" 
                  fill 
                  style={{ objectFit: "cover" }}
                />
              </div>
            </motion.div>
          </div>

          {/* Traits + stats */}
          <div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "28px" }}
            >
              {traits.map((t) => (
                <motion.div
                  key={t.title}
                  variants={cardVariants}
                  whileHover={{ borderColor: "rgba(108,58,255,0.5)", background: "rgba(108,58,255,0.07)", y: -3 }}
                  style={{
                    padding: "20px",
                    borderRadius: "14px",
                    border: "1px solid rgba(180,144,255,0.12)",
                    background: "rgba(255,255,255,0.03)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ color: "#6C3AFF", marginBottom: "10px" }}>{t.icon}</div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", marginBottom: "6px" }}>{t.title}</p>
                  <p style={{ color: "#6B6B80", fontSize: "12px", lineHeight: 1.6 }}>{t.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats avec compteurs animés */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={cardVariants}
                  whileHover={{ borderColor: "rgba(108,58,255,0.4)", transform: "translateY(-3px)" }}
                  style={{
                    padding: "18px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, rgba(108,58,255,0.08), rgba(58,139,255,0.08))",
                    border: "1px solid rgba(108,58,255,0.18)",
                    textAlign: "center",
                    transition: "all 0.25s ease",
                  }}
                >
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                  <p style={{ color: "#6B6B80", fontSize: "11px", marginTop: "6px", lineHeight: 1.4 }}>{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
