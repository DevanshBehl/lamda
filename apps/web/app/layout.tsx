import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LAMDAnalytics — AI-Powered Supply Chain Intelligence",
  description:
    "Predict the safest shipment routes using 7 specialized AI agents. Real-time sea route optimization, risk assessment, and supply chain visibility.",
  keywords: [
    "supply chain",
    "route optimization",
    "AI agents",
    "maritime logistics",
    "shipment tracking",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-navy font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
