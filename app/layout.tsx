import "./globals.css";
import NavTabs from "../components/NavTabs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KP | Official Site",
  description: "KP — Westside Atlanta hip-hop artist. Music, photos, and booking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="nav">
          <div className="container navInner">
            <div className="brand">
              <img className="brandBadge" src="/images/kp-silhouette.png" alt="KP brand badge" />
              <div>KP</div>
            </div>
            <NavTabs />
          </div>
        </header>

        {children}

        <footer className="footer">
          <div className="container">
            <div>© {new Date().getFullYear()} KP. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
