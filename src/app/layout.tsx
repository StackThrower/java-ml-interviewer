import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whiskers — AI Voice Interviewer",
  description: "Voice technical interviews for Java, Python, TypeScript, ML, AI and Acumatica engineers, powered by Claude Haiku.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
