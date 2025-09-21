import Link from "next/link";
import "./globals.css"; // optional agar css file use karni ho

export const metadata = {
  title: "News Website",
  description: "Professional News Website with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          background: "#f8f9fa",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        {/* 🔹 Navbar */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            background: "#023e8a",
            color: "white",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: "bold" }}>📰 NewsPortal</h2>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link href="/" style={{ color: "white", fontWeight: "bold" }}>
              Home
            </Link>
            <Link href="/about" style={{ color: "white", fontWeight: "bold" }}>
              About
            </Link>
            <Link href="/contact" style={{ color: "white", fontWeight: "bold" }}>
              Contact
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main style={{ flex: 1, padding: "20px" }}>{children}</main>

        {/* 🔹 Footer */}
        <footer
          style={{
            background: "#03045e",
            color: "white",
            textAlign: "center",
            padding: "20px",
            marginTop: "auto",
          }}
        >
          <p style={{ margin: 0, fontSize: "16px" }}>
            📧 contact@newsportal.com | ☎ +123 456 7890
          </p>
          <p style={{ margin: "5px 0 0", fontSize: "14px" }}>
            © {new Date().getFullYear()} NewsPortal. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
