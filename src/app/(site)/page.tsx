import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaShop - Modern E-Commerce Platform",
  description: "A modern, full-featured e-commerce solution built with Next.js 14, featuring dynamic content management through Sanity CMS and advanced shopping cart functionality.",
  // other metadata
};

export default function HomePage() {
  return <Home />;
}
