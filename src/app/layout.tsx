import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QC Copilot - AI-Powered Quality Control",
  description: "AI-powered quality control assistant for manufacturing. Defect classification, compliance guidance, and audit tracking.",
  keywords: ["quality control", "manufacturing", "AI", "GMP", "FDA", "compliance", "CAPA", "audit"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
