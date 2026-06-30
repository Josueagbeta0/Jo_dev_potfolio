"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, Lock } from "lucide-react";

const projets = [
  {
    titre: "KAZA",
    tag: "Projet phare · Fin de licence",
    desc: "Plateforme web & mobile de recherche et location de biens immobiliers au Bénin. Paiement Mobile Money, carte interactive Mapbox, chat temps réel, IA de recommandation, vérification KYC.",
    stack: ["Next.js", "Supabase", "React Native", "Groq AI", "Moneroo", "Mapbox"],
    demo: "https://projet-kaza.vercel.app/",
    github: null,
    prive: true,
    stats: ["63 350+ lignes", "87 tests", "59 routes API", "26 tables SQL"],
    gradient: "linear-gradient(135deg, #6C3AFF22, #3A8BFF22)",
    border: "#6C3AFF",
    categories: ["Web", "Mobile", "Pro"],
    isPhare: true,
  },
  {
    titre: "HotPass BJ",
    tag: "Produit commercialisé",
    desc: "Système de gestion de portails captifs WiFi pour opérateurs béninois. Page de connexion personnalisée, dashboard complet de gestion, statistiques d'utilisation.",
    stack: ["Next.js", "PHP", "MySQL", "MikroTik", "PawaPay"],
    demo: null,
    github: null,
    prive: true,
    stats: ["Vendu sur Chariow", "50 000 FCFA"],
    gradient: "linear-gradient(135deg, #3A8BFF22, #B490FF22)",
    border: "#3A8BFF",
    categories: ["Web", "Pro"],
    isPhare: false,
  },
  {
    titre: "Plateforme WebRTC",
    tag: "Stage · CCLS · 2025",
    desc: "Application de communication temps réel (audio/vidéo/texte) développée lors de mon stage au Centre de Conception des Logiciels Libres Services.",
    stack: ["JavaScript", "WebRTC", "Node.js", "Socket.io"],
    demo: null,
    github: null,
    prive: false,
    stats: ["Collaboration en équipe", "3 mois"],
    gradient: "linear-gradient(135deg, #B490FF22, #6C3AFF22)",
    border: "#B490FF",
    categories: ["Web", "Pro"],
    isPhare: false,
  },
  {
    titre: "Neodigital",
    tag: "Entrepreneuriat",
    desc: "Boutique de produits numériques ciblant le marché francophone africain : plans d'architecture, formations, ebooks, packs créatifs. Gestion marketing et ads Facebook.",
    stack: ["Chariow", "Marketing digital", "Facebook Ads", "WhatsApp"],
    demo: null,
    github: null,
    prive: false,
    stats: ["5+ produits", "Marché francophone"],
    gradient: "linear-gradient(135deg, #E74C8B22, #6C3AFF22)",
    border: "#E74C8B",
    categories: ["Web", "Pro"],
    isPhare: false,
  },
  {
    titre: "Autres projets",
    tag: "Exercices & expérimentations",
    desc: "Page WiFi captive animée, site e-commerce, système solaire en Python, animations web, BIRTHDAY WEB GIFT (cadeau web interactif animé), CV interactif.",
    stack: ["HTML", "CSS", "JS", "Python", "PHP"],
    demo: null,
    github: "https://github.com/Josueagbeta0",
    prive: false,
    stats: ["10+ projets"],
    gradient: "linear-gradient(135deg, #3A8BFF22, #E74C8B22)",
    border: "#5B8EFF",
    categories: ["Web", "Perso"],
    isPhare: false,
  },
];

const FILTERS = ["Tous", "Web", "Mobile", "Pro", "Perso"];

// 3D Tilt card effect
function TiltCard({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -7, y: dx * 7 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovering(false); }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: hovering ? 1.02 : 1,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{
        ...style,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Projets() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filteredProjets = projets.filter(p => 
    activeFilter === "Tous" || p.categories.includes(activeFilter)
  );

  return (
    <section id="projets" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "40px" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <p style={{ color: "#6C3AFF", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>
                Projets
              </p>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.2 }}>
                Ce que j&apos;ai{" "}
                <span style={{ background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  construit
                </span>
              </h2>
            </div>

            {/* Filtres */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "99px",
                    border: `1px solid ${activeFilter === f ? "rgba(108,58,255,0.5)" : "rgba(180,144,255,0.15)"}`,
                    background: activeFilter === f ? "rgba(108,58,255,0.1)" : "rgba(255,255,255,0.02)",
                    color: activeFilter === f ? "#B490FF" : "#8B8BA0",
                    fontSize: "13px",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div layout style={{ display: "grid", gridTemplateColumns: "1fr", gap: "28px" }}>
          <AnimatePresence mode="popLayout">
            {filteredProjets.map((p) => (
              <motion.div
                key={p.titre}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, type: "spring" }}
              >
                {p.isPhare ? (
                  <TiltCard
                    style={{
                      padding: "36px",
                      borderRadius: "20px",
                      border: "1px solid rgba(108,58,255,0.3)",
                      background: "linear-gradient(135deg, rgba(108,58,255,0.1), rgba(58,139,255,0.06))",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Glow */}
                    <div style={{
                      position: "absolute",
                      top: "-60px",
                      right: "-60px",
                      width: "220px",
                      height: "220px",
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(108,58,255,0.25), transparent 70%)",
                      pointerEvents: "none",
                    }} />
                    <div style={{
                      position: "absolute",
                      bottom: "-40px",
                      left: "-40px",
                      width: "180px",
                      height: "180px",
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(58,139,255,0.15), transparent 70%)",
                      pointerEvents: "none",
                    }} />

                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "28px" }}>{p.titre}</h3>
                          <span style={{
                            padding: "4px 12px",
                            borderRadius: "999px",
                            background: "rgba(108,58,255,0.2)",
                            border: "1px solid rgba(108,58,255,0.4)",
                            fontSize: "11px",
                            color: "#B490FF",
                            fontWeight: 600,
                          }}>⭐ Projet phare</span>
                          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#6B6B80" }}>
                            <Lock size={12} /> Code privé
                          </span>
                        </div>
                        <p style={{ color: "#8B8BA0", fontSize: "14px" }}>Fin de licence — Institut Les Cours Sonou, 2026</p>
                      </div>
                      <motion.a
                        href={p.demo!}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(108,58,255,0.5)" }}
                        whileTap={{ scale: 0.96 }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "10px 20px",
                          borderRadius: "10px",
                          background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)",
                          color: "white",
                          textDecoration: "none",
                          fontSize: "14px",
                          fontWeight: 600,
                          fontFamily: "'Space Grotesk', sans-serif",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <ExternalLink size={14} /> Voir la démo
                      </motion.a>
                    </div>

                    <p style={{ color: "#A0A0B8", lineHeight: 1.75, fontSize: "15px", marginBottom: "20px" }}>{p.desc}</p>

                    {/* Stats */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
                      {p.stats.map((s) => (
                        <motion.span
                          key={s}
                          whileHover={{ scale: 1.05, background: "rgba(108,58,255,0.25)" }}
                          style={{
                            padding: "6px 14px",
                            borderRadius: "8px",
                            background: "rgba(108,58,255,0.15)",
                            border: "1px solid rgba(108,58,255,0.3)",
                            fontSize: "12px",
                            color: "#B490FF",
                            fontWeight: 600,
                            transition: "all 0.2s ease",
                          }}
                        >
                          {s}
                        </motion.span>
                      ))}
                    </div>

                    {/* Stack */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {p.stack.map((t) => (
                        <span key={t} style={{
                          padding: "4px 12px",
                          borderRadius: "6px",
                          background: "rgba(255,255,255,0.06)",
                          fontSize: "12px",
                          color: "#8B8BA0",
                        }}>{t}</span>
                      ))}
                    </div>
                  </TiltCard>
                ) : (
                  <TiltCard
                    style={{
                      padding: "28px",
                      borderRadius: "16px",
                      border: `1px solid ${p.border}22`,
                      background: p.gradient,
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      height: "100%",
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
                      background: `radial-gradient(circle, ${p.border}20, transparent 70%)`,
                      pointerEvents: "none",
                    }} />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "18px", marginBottom: "4px" }}>{p.titre}</h3>
                        <p style={{ fontSize: "11px", color: p.border, fontWeight: 600 }}>{p.tag}</p>
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        {p.prive && <Lock size={14} style={{ color: "#6B6B80", marginTop: 2 }} />}
                        {p.demo && (
                          <motion.a href={p.demo} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2 }} style={{ color: "#8B8BA0" }}>
                            <ExternalLink size={16} />
                          </motion.a>
                        )}
                        {p.github && (
                          <motion.a href={p.github} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2 }} style={{ color: "#8B8BA0" }}>
                            <GitFork size={16} />
                          </motion.a>
                        )}
                      </div>
                    </div>

                    <p style={{ color: "#8B8BA0", fontSize: "13px", lineHeight: 1.75, flex: 1 }}>{p.desc}</p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {p.stack.map((t) => (
                        <span key={t} style={{
                          padding: "3px 10px",
                          borderRadius: "6px",
                          background: "rgba(255,255,255,0.06)",
                          fontSize: "11px",
                          color: "#8B8BA0",
                        }}>{t}</span>
                      ))}
                    </div>
                  </TiltCard>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
