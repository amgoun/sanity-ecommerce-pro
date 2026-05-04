import React from "react";
import Image from "next/image";
import Link from "next/link";
import HeroFeature from "./HeroFeature";

type HeroFixedProps = {
  imageUrl?: string | null;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const HeroFixed = ({
  imageUrl,
  title = "Discover Our New Collection",
  subtitle = "Explore our latest arrivals with exclusive discounts up to 30% off.",
  ctaLabel = "Shop Now",
  ctaHref = "/shop",
}: HeroFixedProps) => {
  return (
    <section className="overflow-hidden">
      <div className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] bg-[#E5EAF4] flex items-center pt-30 sm:pt-20 lg:pt-0">
        {/* Background image */}
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt="Hero background"
            fill
            className="object-cover object-center"
            priority
          />
        ) : (
          /* Default decorative background when no image is set */
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#E5EAF4] via-[#E5EAF4] to-[#c8d4f0]" />
            <Image
              src="/images/hero/hero-bg.png"
              alt="hero bg"
              className="absolute right-0 bottom-0 opacity-50"
              width={534}
              height={520}
            />
          </>
        )}

        {/* Overlay tint when custom image is provided */}
        {imageUrl && <div className="absolute inset-0 bg-black/40" />}

        {/* Content */}
        <div className="relative z-10 max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 py-16 lg:py-24">
          <div className="max-w-[580px]">
            <span className="inline-block bg-blue/10 text-blue text-sm font-semibold px-5 py-1.5 rounded-full mb-5 uppercase tracking-wide">
              New Season
            </span>
            <h1
              className={`font-bold text-2xl sm:text-4xl lg:text-[52px] leading-tight mb-5 ${
                imageUrl ? "text-white" : "text-dark"
              }`}
            >
              {title}
            </h1>
            <p
              className={`text-sm sm:text-base mb-8 max-w-[430px] leading-relaxed ${
                imageUrl ? "text-white/85" : "text-dark-4"
              }`}
            >
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="inline-flex items-center font-medium text-white text-custom-sm rounded-md bg-blue hover:bg-blue-dark py-3.5 px-9 ease-out duration-200"
              >
                {ctaLabel}
              </Link>
              <Link
                href="/shop"
                className={`inline-flex items-center font-medium text-custom-sm rounded-md py-3.5 px-9 border ease-out duration-200 ${
                  imageUrl
                    ? "border-white/60 text-white hover:border-white"
                    : "border-dark text-dark hover:bg-dark hover:text-white"
                }`}
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>

        {/* Default product illustration when no image is set */}
        {!imageUrl && (
          <div className="absolute right-4 sm:right-10 xl:right-32 bottom-0 hidden sm:block pointer-events-none">
            <Image
              src="/images/hero/hero-01.png"
              alt="featured product"
              width={340}
              height={380}
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        )}
      </div>

      <HeroFeature />
    </section>
  );
};

export default HeroFixed;
