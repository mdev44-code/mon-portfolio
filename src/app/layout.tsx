import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mamadou Madina DIALLO — Développeur Fullstack",
  description:
    "Développeur fullstack : applications web, API REST sécurisées, automatisations n8n et agents IA pour les PME et les entrepreneurs.",
  keywords: [
    "développeur fullstack",
    "API REST",
    "n8n",
    "automatisation",
    "agents IA",
    "FastAPI",
    "Laravel",
    "Spring Boot",
    "portfolio",
  ],
  authors: [{ name: "Mamadou Madina DIALLO" }],
  openGraph: {
    title: "Mamadou Madina DIALLO — Développeur Fullstack",
    description:
      "Applications web, API REST sécurisées, automatisations n8n et agents IA pour les PME et les entrepreneurs.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
