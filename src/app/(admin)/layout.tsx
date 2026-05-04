import "../css/style.css";
import { fontRoboto } from "@/lib/roboto-font";
import "../css/toast.css";
import ToastProvider from "../../components/Common/ToastProvider";
import { ClerkProvider } from "@clerk/nextjs";
import ClientProviders from "../../components/ClientProviders";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaShop Admin - Dashboard",
  description: "Admin dashboard for NovaShop e-commerce platform",
  robots: "noindex, nofollow", // Prevent search engines from indexing admin pages
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider dynamic>
      <html lang="en" className={`${fontRoboto.variable} font-satoshi`} suppressHydrationWarning={true}>
        <body className="bg-gray-1 font-satoshi">
          <ClientProviders>
            {children}
            
            {/* Toast Notifications */}
            <ToastProvider />
          </ClientProviders>
        </body>
      </html>
    </ClerkProvider>
  );
}
