import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sebastiangarcia.cl";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sebastián García — Desarrollador Full Stack & IA",
    template: "%s | Sebastián García",
  },
  description:
    "Portfolio de Sebastián García, Técnico Superior en Informática y desarrollador full stack (Python, FastAPI, React). Agentes de IA, automatización de procesos y software en producción. Valparaíso, Chile.",
  keywords: [
    "Sebastián García",
    "Desarrollador Full Stack",
    "Agentes de IA",
    "Claude API",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "Desarrollador Chile",
    "Portfolio",
  ],
  authors: [{ name: "Sebastián García", url: siteUrl }],
  creator: "Sebastián García",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "Sebastián García — Portfolio",
    title: "Sebastián García — Desarrollador Full Stack & IA",
    description:
      "Software full stack con Python y React, agentes de IA y automatización de procesos. Mira mis proyectos y hablemos.",
    images: [
      {
        url: "/image/profile/avatar-3d.png",
        width: 450,
        height: 450,
        alt: "Sebastián García — Desarrollador Full Stack & IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebastián García — Desarrollador Full Stack & IA",
    description:
      "Software full stack con Python y React, agentes de IA y automatización de procesos.",
    images: ["/image/profile/avatar-3d.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
