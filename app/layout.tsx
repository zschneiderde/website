import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zschneider.de"),
  title: {
    default: "Zach Schneider",
    template: "%s | Zach Schneider",
  },
  description:
    "Zach Schneider is an Arizona-born, Hamburg-based researcher, homelab operator, and programmer focused on privacy and systems.",
  openGraph: {
    title: "Zach Schneider",
    description:
      "Arizona-born, Hamburg-based researcher, homelab operator, and programmer focused on privacy and systems.",
    url: "https://zschneider.de",
    siteName: "Zach Schneider",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
