"use client";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitFork, Star, ExternalLink, Globe, Users, Code2, RefreshCw, Clock } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  langColor: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  topics: string[];
  isForked: boolean;
  homepage: string | null;
}

interface GitHubData {
  user: {
    login: string;
    name: string;
    bio: string;
    avatar: string;
    publicRepos: number;
    followers: number;
    following: number;
    createdAt: string;
    location: string;
  };
  repos: Repo[];
  topLangs: { lang: string; count: number; color: string; percent: number }[];
  fetchedAt: string;
}

function timeAgo(dateStr: string) {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return "à l'instant";
  if (diff < 3600) return `il y a ${Math.floor(diff / 60)}min`;
  if (diff < 86400) return `il y a ${Math.floor(diff / 3600)}h`;
  if (diff < 2592000) return `il y a ${Math.floor(diff / 86400)}j`;
  return `il y a ${Math.floor(diff / 2592000)} mois`;
}

function SkeletonCard() {
  return (
    <div style={{
      padding: "24px",
      borderRadius: "16px",
      border: "1px solid rgba(180,144,255,0.08)",
      background: "rgba(255,255,255,0.02)",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    }}>
      <div className="skeleton" style={{ height: 18, width: "60%" }} />
      <div className="skeleton" style={{ height: 12, width: "90%" }} />
      <div className="skeleton" style={{ height: 12, width: "75%" }} />
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <div className="skeleton" style={{ height: 22, width: 60 }} />
        <div className="skeleton" style={{ height: 22, width: 40 }} />
      </div>
    </div>
  );
}

export default function GithubActivity() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      if (!res.ok) throw new Error("fetch failed");
      const json = await res.json();
      setData(json);
      setLastUpdate(new Date());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Rafraîchissement automatique toutes les 60 secondes
    const interval = setInterval(() => fetchData(true), 60000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <section
      id="github"
      style={{ padding: "100px 24px", background: "linear-gradient(180deg, rgba(58,139,255,0.03) 0%, rgba(10,10,15,0) 100%)" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "60px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <p style={{ color: "#3A8BFF", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>
                GitHub Live
              </p>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.2 }}>
                Mon activité{" "}
                <span style={{ background: "linear-gradient(135deg, #3A8BFF, #B490FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  GitHub
                </span>
              </h2>
            </div>

            {/* Live badge + refresh */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {lastUpdate && (
                <span style={{ fontSize: "12px", color: "#6B6B80", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} />
                  Mis à jour {timeAgo(lastUpdate.toISOString())}
                </span>
              )}
              <motion.button
                onClick={() => fetchData(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid rgba(58,139,255,0.3)",
                  background: "rgba(58,139,255,0.08)",
                  color: "#3A8BFF",
                  fontSize: "12px",
                  fontFamily: "'Inter', sans-serif",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                <motion.div animate={{ rotate: refreshing ? 360 : 0 }} transition={{ duration: 0.7, repeat: refreshing ? Infinity : 0, ease: "linear" }}>
                  <RefreshCw size={14} />
                </motion.div>
                {refreshing ? "Chargement..." : "Actualiser"}
              </motion.button>

              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: "999px", border: "1px solid rgba(74,222,128,0.3)", background: "rgba(74,222,128,0.08)" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
                <span style={{ fontSize: "11px", color: "#4ade80", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>Live</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Error state */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "60px 24px", color: "#8B8BA0" }}
          >
            <p style={{ fontSize: "40px", marginBottom: 16 }}>⚠️</p>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginBottom: 8 }}>Impossible de charger les données GitHub</p>
            <p style={{ fontSize: "13px", color: "#6B6B80", marginBottom: 24 }}>Vérifie ta connexion internet.</p>
            <button onClick={() => fetchData()} style={{ padding: "8px 20px", borderRadius: "8px", background: "rgba(58,139,255,0.1)", border: "1px solid rgba(58,139,255,0.3)", color: "#3A8BFF", cursor: "pointer", fontSize: "13px" }}>
              Réessayer
            </button>
          </motion.div>
        )}

        {/* User stats */}
        {!error && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px", marginBottom: "40px" }}
            >
              {loading ? (
                [1,2,3,4].map(i => (
                  <div key={i} style={{ padding: "24px", borderRadius: "14px", border: "1px solid rgba(180,144,255,0.08)", background: "rgba(255,255,255,0.02)" }}>
                    <div className="skeleton" style={{ height: 32, width: "60%", marginBottom: 8 }} />
                    <div className="skeleton" style={{ height: 14, width: "80%" }} />
                  </div>
                ))
              ) : data ? [
                { icon: <Code2 size={18} />, value: data.user.publicRepos, label: "Repos publics", color: "#6C3AFF" },
                { icon: <Users size={18} />, value: data.user.followers, label: "Followers", color: "#3A8BFF" },
                { icon: <GitFork size={18} />, value: data.user.following, label: "Following", color: "#B490FF" },
                { icon: <Star size={18} />, value: data.repos.reduce((s, r) => s + r.stars, 0), label: "Stars total", color: "#FFB830" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ borderColor: stat.color + "44", transform: "translateY(-3px)" }}
                  style={{
                    padding: "24px",
                    borderRadius: "14px",
                    border: `1px solid ${stat.color}22`,
                    background: `linear-gradient(135deg, ${stat.color}08, transparent)`,
                    transition: "all 0.25s ease",
                  }}
                >
                  <div style={{ color: stat.color, marginBottom: 8 }}>{stat.icon}</div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "28px", color: stat.color }}>{stat.value}</p>
                  <p style={{ fontSize: "12px", color: "#6B6B80", marginTop: 4 }}>{stat.label}</p>
                </motion.div>
              )) : null}
            </motion.div>

            {/* Top languages */}
            {!loading && data && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                style={{
                  marginBottom: "40px",
                  padding: "28px",
                  borderRadius: "16px",
                  border: "1px solid rgba(180,144,255,0.1)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "14px", marginBottom: "20px", color: "#F0EEFF" }}>
                  Langages les plus utilisés
                </p>
                {/* Bar chart */}
                <div style={{ display: "flex", height: 10, borderRadius: 5, overflow: "hidden", marginBottom: 16, gap: 2 }}>
                  {data.topLangs.map((l, i) => (
                    <motion.div
                      key={l.lang}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                      style={{ background: l.color, borderRadius: 3 }}
                      title={`${l.lang}: ${l.percent}%`}
                    />
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {data.topLangs.map((l) => (
                    <div key={l.lang} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: l.color, display: "inline-block", flexShrink: 0 }} />
                      <span style={{ fontSize: "12px", color: "#8B8BA0", fontFamily: "'Inter', sans-serif" }}>{l.lang}</span>
                      <span style={{ fontSize: "11px", color: "#4A4A60" }}>{l.percent}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Repos grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
              {loading ? (
                [1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)
              ) : data?.repos.map((repo, i) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  whileHover={{ borderColor: "rgba(58,139,255,0.4)", transform: "translateY(-5px)", boxShadow: "0 12px 40px rgba(58,139,255,0.1)" }}
                  style={{
                    padding: "24px",
                    borderRadius: "16px",
                    border: "1px solid rgba(180,144,255,0.1)",
                    background: "rgba(255,255,255,0.025)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    transition: "all 0.25s ease",
                    cursor: "default",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Glow on hover */}
                  <div style={{
                    position: "absolute",
                    top: -40,
                    right: -40,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: repo.language ? `radial-gradient(circle, ${repo.langColor}15, transparent 70%)` : "none",
                    pointerEvents: "none",
                  }} />

                  {/* Repo header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F0EEFF", flex: 1 }}>
                      {repo.isForked && <span style={{ fontSize: "11px", color: "#6B6B80", marginRight: 6 }}>🍴</span>}
                      {repo.name}
                    </p>
                    <div style={{ display: "flex", gap: 8 }}>
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noopener noreferrer" title="Voir le site" style={{ color: "#8B8BA0" }}>
                          <Globe size={14} />
                        </a>
                      )}
                      <a href={repo.url} target="_blank" rel="noopener noreferrer" title="Voir sur GitHub" style={{ color: "#8B8BA0" }}>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: "12px", color: "#6B6B80", lineHeight: 1.6, flex: 1, minHeight: "36px" }}>
                    {repo.description || "Pas de description"}
                  </p>

                  {/* Topics */}
                  {repo.topics.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {repo.topics.map(t => (
                        <span key={t} style={{ padding: "2px 8px", borderRadius: "4px", background: "rgba(58,139,255,0.1)", border: "1px solid rgba(58,139,255,0.2)", fontSize: "10px", color: "#3A8BFF" }}>{t}</span>
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto", paddingTop: 8, borderTop: "1px solid rgba(180,144,255,0.06)" }}>
                    {repo.language && (
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: repo.langColor, display: "inline-block" }} />
                        <span style={{ fontSize: "11px", color: "#8B8BA0" }}>{repo.language}</span>
                      </div>
                    )}
                    {repo.stars > 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <Star size={11} style={{ color: "#FFB830" }} />
                        <span style={{ fontSize: "11px", color: "#8B8BA0" }}>{repo.stars}</span>
                      </div>
                    )}
                    {repo.forks > 0 && (
                      <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <GitFork size={11} style={{ color: "#8B8BA0" }} />
                        <span style={{ fontSize: "11px", color: "#8B8BA0" }}>{repo.forks}</span>
                      </div>
                    )}
                    <span style={{ marginLeft: "auto", fontSize: "10px", color: "#4A4A60" }}>
                      {timeAgo(repo.updatedAt)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View all link */}
            {!loading && data && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                style={{ textAlign: "center", marginTop: "40px" }}
              >
                <motion.a
                  href={`https://github.com/${data.user.login}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(58,139,255,0.25)" }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 28px",
                    borderRadius: "10px",
                    border: "1px solid rgba(58,139,255,0.35)",
                    background: "rgba(58,139,255,0.08)",
                    color: "#3A8BFF",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    transition: "all 0.25s ease",
                  }}
                >
                  <GitFork size={16} />
                  Voir tous les repos ({data.user.publicRepos})
                </motion.a>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
