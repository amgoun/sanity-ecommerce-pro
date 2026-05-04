"use client";
import React, { useRef } from "react";
import Link from "next/link";
import HeroFeature from "./HeroFeature";

type HeroVideoProps = {
  videoUrl?: string | null;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const HeroVideo = ({
  videoUrl,
  title = "Discover Our New Collection",
  subtitle = "Explore our latest arrivals with exclusive discounts up to 30% off.",
  ctaLabel = "Shop Now",
  ctaHref = "/shop",
}: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="overflow-hidden">
      {/* Full-viewport-width video hero */}
      <div className="relative w-full h-[520px] sm:h-[600px] lg:h-[700px] bg-[#1a2b4a]">
        {videoUrl ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          /* Animated gradient fallback when no video is set */
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a2b4a] via-[#2563eb] to-[#1e3a8a] animate-pulse" />
        )}

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Decorative blobs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue/10 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center text-white max-w-2xl">
            <span className="inline-block bg-blue px-5 py-1.5 rounded-full text-sm font-medium mb-5 tracking-wide uppercase">
              Limited Time Offer
            </span>
            <h1 className="font-bold text-3xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-white/80 mb-8 max-w-xl mx-auto">
              {subtitle}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href={ctaHref}
                className="inline-flex items-center font-medium bg-blue hover:bg-blue-dark text-white px-9 py-3.5 rounded-md ease-out duration-200"
              >
                {ctaLabel}
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center font-medium border border-white/60 hover:border-white text-white px-9 py-3.5 rounded-md ease-out duration-200"
              >
                Browse All
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>

      <HeroFeature />
    </section>
  );
};

export default HeroVideo;
