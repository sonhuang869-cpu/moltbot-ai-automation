import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moltbot AI Automation | Implementation & Mentorship",
  description:
    "Expert AI automation implementation with Moltbot. Cloud setup, API integrations, workflow automation, and complete knowledge transfer for enterprise operations.",
  keywords: [
    "Moltbot",
    "AI Automation",
    "Cloud Implementation",
    "API Integration",
    "Mining Technology",
    "Industrial IoT",
    "SCADA",
    "Enterprise Automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-poppins">{children}</body>
    </html>
  );
}
