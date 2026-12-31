import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://freeops.netlify.app"),
  title: "FreeOps | Open tools for everyone",
  description:
    "FreeOps is an open-source community building practical tools for everyone, from observability and infrastructure to social publishing and more.",
  openGraph: {
    type: "website",
    url: "https://freeops.netlify.app",
    siteName: "FreeOps",
    title: "FreeOps | Open tools for everyone",
    description:
      "Discover community-built open-source tools for real-world needs, spanning observability, infrastructure, social publishing, and more.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreeOps — Open tools for everyone"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeOps | Open tools for everyone",
    description:
      "Discover community-built open-source tools for real-world needs, spanning observability, infrastructure, social publishing, and more.",
    images: ["/og-image.png"]
  }
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-base text-text-primary antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{props.children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

