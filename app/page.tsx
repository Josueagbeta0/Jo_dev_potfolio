import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import APropos from "@/components/APropos";
import Competences from "@/components/Competences";
import GithubActivity from "@/components/GithubActivity";
import Projets from "@/components/Projets";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <APropos />
      <div className="section-divider" />
      <Competences />
      <div className="section-divider" />
      <GithubActivity />
      <div className="section-divider" />
      <Projets />
      <div className="section-divider" />
      <Contact />
    </main>
  );
}
