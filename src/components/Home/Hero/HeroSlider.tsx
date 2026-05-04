"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import HeroFeature from "./HeroFeature";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export type SliderSlide = {
  badge?: string;
  title: string;
  description?: string;
  imageUrl?: string | null;
  backgroundColor?: string;
  accentColor?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

const FALLBACK_SLIDES: SliderSlide[] = [
  {
    badge: "30% Sale Off",
    title: "True Wireless Noise Cancelling Headphone",
    description:
      "Experience superior sound quality with our premium wireless headphones. Perfect for music lovers and professionals alike.",
    backgroundColor: "#f2f0ea",
    imageUrl: "/images/hero/hero-01.png",
    ctaLabel: "Shop Now",
    ctaHref: "/shop",
    accentColor: "#010101",
  },
  {
    badge: "New Arrival",
    title: "iPhone 14 Plus & 14 Pro Max",
    description:
      "The latest iPhone with a super-speedy A15 Bionic chip and all-day battery life.",
    backgroundColor: "#F0F4FF",
    imageUrl: "/images/hero/hero-02.png",
    ctaLabel: "Buy Now",
    ctaHref: "/shop",
    accentColor: "#1c3d5a",
  },
  {
    badge: "Limited Offer",
    title: "Premium Wireless Headphone Collection",
    description:
      "Immerse yourself in crystal-clear audio. Noise cancelling technology meets sleek, modern design.",
    backgroundColor: "#FFF4E5",
    imageUrl: "/images/hero/hero-01.png",
    ctaLabel: "Explore",
    ctaHref: "/shop",
    accentColor: "#e67e22",
  },
];

type HeroSliderProps = {
  slides?: SliderSlide[];
};

const HeroSlider = ({ slides }: HeroSliderProps) => {
  const activeSlides = slides && slides.length > 0 ? slides : FALLBACK_SLIDES;

  return (
    <section className="overflow-hidden">
      <Swiper
        spaceBetween={0}
        centeredSlides
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        modules={[Autoplay, Pagination, Navigation]}
        className="hero-full-slider"
      >
        {activeSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center pt-30 sm:pt-20 lg:pt-0"
              style={{ backgroundColor: slide.backgroundColor ?? "#f2f0ea" }}
            >
              <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
                <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-8">
                  {/* Text content */}
                  <div className="max-w-[540px] pb-10 sm:pb-15 lg:pb-0">
                    {slide.badge && (
                      <span
                        className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-5"
                        style={{
                          backgroundColor: (slide.accentColor ?? "#010101") + "20",
                          color: slide.accentColor ?? "#010101",
                        }}
                      >
                        {slide.badge}
                      </span>
                    )}
                    <h1 className="font-bold text-dark text-2xl sm:text-3xl lg:text-heading-3 mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    {slide.description && (
                      <p className="text-dark-4 text-sm sm:text-base mb-8 max-w-[420px]">
                        {slide.description}
                      </p>
                    )}
                    <Link
                      href={slide.ctaHref ?? "/shop"}
                      className="inline-flex items-center font-medium text-white text-custom-sm rounded-md py-3.5 px-9 ease-out duration-200 hover:opacity-90"
                      style={{ backgroundColor: slide.accentColor ?? "#010101" }}
                    >
                      {slide.ctaLabel ?? "Shop Now"}
                    </Link>
                  </div>

                  {/* Product image */}
                  {slide.imageUrl && (
                    <div className="flex-shrink-0">
                      <Image
                        src={slide.imageUrl}
                        alt={slide.title}
                        width={400}
                        height={420}
                        className="object-contain drop-shadow-xl"
                        priority={index === 0}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <HeroFeature />
    </section>
  );
};

export default HeroSlider;
