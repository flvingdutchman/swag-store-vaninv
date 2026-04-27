import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/shell/footer";
import { Header } from "@/components/shell/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swag Store Assignment",
  description: "Certification-ready Next.js 16 storefront for the Vercel Swag Store API.",
  generator: "vswag-cert-v3",
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-full flex-col bg-[radial-gradient(circle_at_top,#fff8e8,transparent_38%),linear-gradient(180deg,#fbf8f2_0%,#f4efe6_100%)]">
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
