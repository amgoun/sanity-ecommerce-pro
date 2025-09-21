import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import ClientProviders from "../../components/ClientProviders";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShopFlow - Modern E-Commerce Platform",
  description: "A modern, full-featured e-commerce solution built with Next.js 14, featuring dynamic content management through Sanity CMS and advanced shopping cart functionality.",
  keywords: "e-commerce, nextjs, react, typescript, sanity cms, online store, shopping cart",
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "ShopFlow - Modern E-Commerce Platform",
    description: "A modern, full-featured e-commerce solution built with Next.js 14",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopFlow - Modern E-Commerce Platform",
    description: "A modern, full-featured e-commerce solution built with Next.js 14",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider dynamic>
      <html lang="en" suppressHydrationWarning={true}>
        <body>
          <ClientProviders>
            <Header />
            {children}
            <Footer />
          </ClientProviders>
        </body>
      </html>
    </ClerkProvider>
  );
}
