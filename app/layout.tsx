import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HN Real State",
  description: "Terrenos y casas en Honduras para hondureños en Estados Unidos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
