import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import PageLoader from "@/components/PageLoader";
import ScrollProgress from "@/components/ScrollProgress";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Josué Arthur — Développeur Web Fullstack",
  description: "Portfolio de Agbeta Sedjlo Josué Arthur, développeur web fullstack basé à Bohicon, Bénin.",
  keywords: ["développeur web", "fullstack", "Bénin", "Next.js", "React", "freelance"],
  openGraph: {
    title: "Josué Arthur — Développeur Web Fullstack",
    description: "Portfolio de Agbeta Sedjlo Josué Arthur",
    url: "https://josueagbeta.vercel.app",
    siteName: "Josué Arthur Portfolio",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <PageLoader />
        <CustomCursor />
        <ScrollProgress />
        {children}
        <Toaster theme="dark" position="bottom-right" richColors toastOptions={{ style: { background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(180,144,255,0.2)', backdropFilter: 'blur(10px)', color: '#F0EEFF' } }} />
      </body>
    </html>
  );
}
