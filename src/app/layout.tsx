import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grootan",
  description: "Grootan — coming soon",
  // Prevent search engines from indexing the reveal page
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}