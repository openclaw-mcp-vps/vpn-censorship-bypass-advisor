import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VPN Censorship Bypass Advisor",
  description: "Country-specific recommendations for censorship-resistant internet access methods."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9d1fe240-9da9-4d5b-9c46-f2a5685c51ca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
