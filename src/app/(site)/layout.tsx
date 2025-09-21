import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import ClientProviders from "../../components/ClientProviders";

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
