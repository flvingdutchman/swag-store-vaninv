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
  themeColor: "#171719",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-stone-950 text-stone-50">
        <div className="flex min-h-full flex-col bg-[radial-gradient(circle_at_top,#292524,transparent_40%),linear-gradient(180deg,#1c1917_0%,#0c0a09_100%)]">
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
