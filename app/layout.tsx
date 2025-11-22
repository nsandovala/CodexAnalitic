// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codex Analitic",
  description: "Plataforma de análisis predictivo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-b from-[#0a0f2d] to-[#0f0b28] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
