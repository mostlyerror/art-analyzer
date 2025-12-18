import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Art Analyzer | Visual Analysis Tool",
  description: "Discover the elements that make artwork compelling - analyze subject, color, composition, style, and mood.",
  openGraph: {
    title: "Art Analyzer",
    description: "AI-powered artwork analysis tool",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
