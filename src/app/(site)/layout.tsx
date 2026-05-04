import "../css/style.css";
import { fontRoboto } from "@/lib/roboto-font";
import "../css/toast.css";

import HeaderServer from "../../components/Server/HeaderServer";
import Footer from "../../components/Footer";
import ToastProvider from "../../components/Common/ToastProvider";
import { ClerkProvider } from "@clerk/nextjs";
import ClientProviders from "../../components/ClientProviders";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "NovaShop - Modern E-Commerce Platform",
  description: "A modern, full-featured e-commerce solution built with Next.js 14, featuring dynamic content management through Sanity CMS and advanced shopping cart functionality.",
  keywords: "e-commerce, nextjs, react, typescript, sanity cms, online store, shopping cart",
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "NovaShop - Modern E-Commerce Platform",
    description: "A modern, full-featured e-commerce solution built with Next.js 14",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaShop - Modern E-Commerce Platform",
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
      <html lang="en" className={`${fontRoboto.variable} font-satoshi`} suppressHydrationWarning={true}>
        <body>
          <ClientProviders>
            <HeaderServer />
            
            {children}
            <Footer />
            
            {/* Toast Notifications */}
            <ToastProvider />
          </ClientProviders>
        </body>
      </html>
    </ClerkProvider>
  );
}
