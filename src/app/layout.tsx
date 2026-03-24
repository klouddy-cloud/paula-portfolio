import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paula Barquin — UGC Creator",
  description: "Creadora de contenido UGC. Decoración, lifestyle, beauty y mucho más.",
  openGraph: {
    title: "Paula Barquin — UGC Creator",
    description: "Creadora de contenido UGC. Decoración, lifestyle, beauty y mucho más.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
