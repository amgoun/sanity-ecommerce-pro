"use client";

import { useState, useEffect } from "react";
import { ModalProvider } from "../app/context/QuickViewModalContext";
import { CartModalProvider } from "../app/context/CartSidebarModalContext";
import { PreviewSliderProvider } from "../app/context/PreviewSliderContext";
import QuickViewModal from "@/components/Common/QuickViewModal";
import CartSidebarModal from "@/components/Common/CartSidebarModal";
import PreviewSliderModal from "@/components/Common/PreviewSlider";
import ScrollToTop from "@/components/Common/ScrollToTop";
import PreLoader from "@/components/Common/PreLoader";

interface ClientProvidersProps {
  children: React.ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return <PreLoader />;
  }

  return (
    <CartModalProvider>
      <ModalProvider>
        <PreviewSliderProvider>
          {children}
          <QuickViewModal />
          <CartSidebarModal />
          <PreviewSliderModal />
          <ScrollToTop />
        </PreviewSliderProvider>
      </ModalProvider>
    </CartModalProvider>
  );
}
