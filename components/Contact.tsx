"use client";
import { motion } from "framer-motion";
import { Mail, MessageCircle, GitFork, MapPin, Copy, Check, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard.writeText("josueagbeta@gmail.com");
    setCopied(true);
    toast.success("Email copié dans le presse-papier !");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulation d'un envoi au serveur (ex: Web3Forms, Resend)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Message envoyé avec succès ! Je vous répondrai très vite.");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const contacts = [
    {
      icon: <Mail size={22} />,
      label: "Email",
      value: "josueagbeta@gmail.com",
      href: "mailto:josueagbeta@gmail.com",
      color: "#6C3AFF",
      desc: "Réponse sous 24h",
    },
    {
      icon: <MessageCircle size={22} />,
      label: "WhatsApp",
      value: "(+229) 01 60 25 49 34",
      href: "https://wa.me/22960254934",
      color: "#25D366",
      desc: "Réponse rapide",
    },
    {
      icon: <GitFork size={22} />,
      label: "GitHub",
      value: "github.com/Josueagbeta0",
      href: "https://github.com/Josueagbeta0",
      color: "#B490FF",
      desc: "Voir mes projets",
    },
    {
      icon: <MapPin size={22} />,
      label: "Localisation",
      value: "Bohicon, Bénin 🇧🇯",
      href: null,
      color: "#3A8BFF",
      desc: "Ouvert au remote",
    },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "100px 24px 60px",
        background: "linear-gradient(180deg, rgba(10,10,15,0) 0%, rgba(108,58,255,0.05) 100%)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <p style={{ color: "#6C3AFF", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>
            Contact
          </p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.2, marginBottom: "16px" }}>
            Travaillons{" "}
            <span style={{ background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              ensemble
            </span>
          </h2>
          <p style={{ color: "#8B8BA0", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
            Disponible pour des missions freelance, un emploi en CDI ou des collaborations. N'hésitez pas à me contacter.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px", marginBottom: "40px" }}>
          {/* Section gauche : Cartes de contact */}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "30px" }}>
              {contacts.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {c.href ? (
                    <motion.a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      whileHover={{ borderColor: c.color + "66", transform: "translateY(-4px)", boxShadow: `0 8px 30px ${c.color}15` }}
                      style={{
                        display: "block",
                        padding: "24px",
                        borderRadius: "16px",
                        border: `1px solid ${c.color}22`,
                        background: "rgba(255,255,255,0.02)",
                        textDecoration: "none",
                        transition: "all 0.25s ease",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ color: c.color, marginBottom: "12px" }}>{c.icon}</div>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "14px", marginBottom: "6px", color: "#F0EEFF" }}>{c.label}</p>
                      <p style={{ fontSize: "12px", color: "#8B8BA0", marginBottom: "4px" }}>{c.value}</p>
                      <p style={{ fontSize: "11px", color: c.color, fontWeight: 500 }}>{c.desc}</p>
                    </motion.a>
                  ) : (
                    <div
                      style={{
                        padding: "24px",
                        borderRadius: "16px",
                        border: `1px solid ${c.color}22`,
                        background: "rgba(255,255,255,0.02)",
                      }}
                    >
                      <div style={{ color: c.color, marginBottom: "12px" }}>{c.icon}</div>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "14px", marginBottom: "6px", color: "#F0EEFF" }}>{c.label}</p>
                      <p style={{ fontSize: "12px", color: "#8B8BA0", marginBottom: "4px" }}>{c.value}</p>
                      <p style={{ fontSize: "11px", color: c.color, fontWeight: 500 }}>{c.desc}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.button
                onClick={copyEmail}
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(108,58,255,0.2)" }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  gap: "10px",
                  padding: "16px",
                  borderRadius: "14px",
                  background: copied
                    ? "linear-gradient(135deg, #27AE60, #2ECC71)"
                    : "rgba(108,58,255,0.1)",
                  border: copied ? "none" : "1px solid rgba(180,144,255,0.3)",
                  color: copied ? "white" : "#B490FF",
                  fontSize: "15px",
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Email copié !" : "Copier mon email"}
              </motion.button>
            </motion.div>
          </div>

          {/* Section droite : Formulaire de contact */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(180,144,255,0.1)",
              borderRadius: "20px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "24px", fontWeight: 700, color: "#F0EEFF", marginBottom: "8px" }}>
              Envoyez-moi un message
            </h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="name" style={{ fontSize: "13px", color: "#8B8BA0", fontWeight: 500 }}>Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  background: "rgba(10,10,15,0.5)",
                  border: "1px solid rgba(180,144,255,0.15)",
                  color: "#F0EEFF",
                  fontFamily: "'Inter', sans-serif",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(180,144,255,0.5)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(180,144,255,0.15)"}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="email" style={{ fontSize: "13px", color: "#8B8BA0", fontWeight: 500 }}>Adresse email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  background: "rgba(10,10,15,0.5)",
                  border: "1px solid rgba(180,144,255,0.15)",
                  color: "#F0EEFF",
                  fontFamily: "'Inter', sans-serif",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(180,144,255,0.5)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(180,144,255,0.15)"}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="message" style={{ fontSize: "13px", color: "#8B8BA0", fontWeight: 500 }}>Votre message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  background: "rgba(10,10,15,0.5)",
                  border: "1px solid rgba(180,144,255,0.15)",
                  color: "#F0EEFF",
                  fontFamily: "'Inter', sans-serif",
                  outline: "none",
                  resize: "vertical",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(180,144,255,0.5)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(180,144,255,0.15)"}
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "16px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #6C3AFF, #3A8BFF)",
                border: "none",
                color: "white",
                fontSize: "15px",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                marginTop: "8px",
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? (
                <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin-slow 1s linear infinite" }} />
              ) : (
                <>
                  Envoyer <Send size={16} />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          style={{
            textAlign: "center",
            marginTop: "80px",
            paddingTop: "32px",
            borderTop: "1px solid rgba(180,144,255,0.1)",
          }}
        >
          <p style={{ color: "#6B6B80", fontSize: "13px", fontFamily: "'Inter', sans-serif" }}>
            Conçu & développé par{" "}
            <span style={{ color: "#B490FF", fontWeight: 600 }}>Agbeta Sedjlo Josué Arthur</span>
            {" "}· Bohicon, Bénin 🇧🇯 · {new Date().getFullYear()}
          </p>
          <p style={{ color: "#4A4A60", fontSize: "12px", marginTop: "6px" }}>
            Construit avec Next.js · Framer Motion · Déployé sur Vercel
          </p>
        </motion.div>
      </div>
    </section>
  );
}
