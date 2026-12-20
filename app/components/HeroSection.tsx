"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import HeroHeader from "./HeroHeader";

interface HeroSlide {
  id: string;
  badge: string;
  secondaryBadge?: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  lightImage: string;
  darkImage: string;
  imageAlt: string;
  contentAlign: "right" | "left";
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "buddha-sale",
    badge: "50% OFF SALE",
    secondaryBadge: "BEST PRICE",
    eyebrow: "Meditation",
    title: "Buy A Buddha Statue",
    description:
      "Rutrum quisque non tellus orci ac auctor augue. Massa sapien faucibus et molestie ac feugiat sed lectus viverra mauris.",
    ctaLabel: "Shop Now",
    ctaHref: "#shop",
    lightImage: "/images/hero-buddha-premium.jpg",
    darkImage: "/images/hero-zen-buddha.jpg",
    imageAlt:
      "Meditating Buddha statue in serene sanctuary setting with lotus blossoms and reflecting water",
    contentAlign: "right",
  },
  {
    id: "handcrafted-idols",
    badge: "-60% OFF",
    secondaryBadge: "20% OFF SELECT IDOLS",
    eyebrow: "Handcrafted",
    title: "Sacred Brass & Wood",
    description:
      "Explore finely carved wooden Buddha sculptures and antique bronze spiritual statues crafted by master artisans.",
    ctaLabel: "Shop Now",
    ctaHref: "#shop",
    lightImage: "/images/slider-1.png",
    darkImage: "/images/hero-zen-wood-brass.jpg",
    imageAlt:
      "Carved wooden Buddha and antique bronze deity statues in tranquil sanctuary lighting",
    contentAlign: "right",
  },
  {
    id: "limited-offer",
    badge: "LIMITED OFFER",
    eyebrow: "Heritage Craft",
    title: "Antique Brass Idols",
    description:
      "Bring timeless serenity and heritage craftsmanship into your sanctuary with our curated collection of brass statues.",
    ctaLabel: "Shop Now",
    ctaHref: "#shop",
    lightImage: "/images/hero-blue-3.jpg",
    darkImage: "/images/hero-zen-antique.jpg",
    imageAlt:
      "Handcrafted antique brass deity sculpture displayed in a calm architectural sanctuary",
    contentAlign: "left",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Collection"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }}
      tabIndex={0}
      className="relative w-full overflow-hidden bg-[#EAF2FA] dark:bg-[#0B1120] outline-none min-h-[600px] sm:min-h-[660px] md:h-[700px] lg:h-[820px] xl:h-[900px] flex flex-col"
    >
      {/* Background Slide Images with Cool-Blue Ice-Mist Grade */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 -z-10"
            }`}
          >
            {/* Light Mode Image */}
            <Image
              src={slide.lightImage}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`block dark:hidden object-cover ${
                slide.contentAlign === "right"
                  ? "object-[28%_top] md:object-top"
                  : "object-[72%_top] md:object-top"
              } ${isActive ? "animate-hero-image" : ""}`}
            />
            {/* Dark Mode Image */}
            <Image
              src={slide.darkImage}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`hidden dark:block object-cover ${
                slide.contentAlign === "right"
                  ? "object-[28%_top] md:object-top"
                  : "object-[72%_top] md:object-top"
              } ${isActive ? "animate-hero-image" : ""}`}
            />
            {/* Adaptive Light-Blue Ice-Mist / Dark Twilight Scrim */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#DCEAF7]/40 via-[#EAF2FA]/20 to-[#1E3A8A]/10 dark:from-[#0B1120]/45 dark:via-[#0F172A]/25 dark:to-[#0B1120]/70" />
            {/* Mobile Bottom-Up Scrim for clean text legibility over statue base */}
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#F6FAFE] via-[#F6FAFE]/85 to-transparent dark:from-[#0B1120] dark:via-[#0B1120]/80 md:hidden" />
          </div>
        );
      })}

      {/* Frosted top scrim for header readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-32 bg-gradient-to-b from-[#F6FAFE]/95 via-[#F6FAFE]/75 to-transparent dark:from-[#0B1120]/90 dark:via-[#0B1120]/55 md:block"
      />

      {/* Overlaid Header */}
      <HeroHeader />

      {/* Main Hero Content Container with safe top clearance below sticky header */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-end md:items-center px-6 sm:px-10 lg:px-16 pt-8 pb-24 md:pt-14 md:pb-16">
        <div
          className={`w-full flex ${
            activeSlide.contentAlign === "right"
              ? "md:justify-end"
              : "md:justify-start"
          }`}
        >
          <div
            key={activeSlide.id}
            className={`w-full max-w-[500px] lg:max-w-[560px] xl:max-w-[600px] ${
              activeSlide.contentAlign === "right"
                ? "md:mr-0 md:translate-x-4 lg:translate-x-6"
                : "md:ml-[4%] lg:ml-[8%]"
            }`}
          >
            {/* React Promotional Badge Overlay */}
            <div
              className="animate-hero-text mb-3 flex flex-wrap items-center gap-2"
              style={{ animationDelay: "40ms" }}
            >
              <span className="inline-flex items-center rounded-full bg-[#1E3A8A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
                {activeSlide.badge}
              </span>
              {activeSlide.secondaryBadge && (
                <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-[#EAF2FA]/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#1E3A8A]">
                  {activeSlide.secondaryBadge}
                </span>
              )}
            </div>

            <span
              className="animate-hero-text block font-script text-3xl sm:text-4xl lg:text-[42px] leading-none text-[#1E3A8A] dark:text-[#93C5FD] mb-1"
              style={{ animationDelay: "120ms" }}
            >
              {activeSlide.eyebrow}
            </span>

            <h1
              className="animate-hero-text font-display text-4xl sm:text-5xl md:text-[46px] lg:text-[60px] xl:text-[70px] md:whitespace-nowrap font-medium tracking-tight text-[#0F172A] dark:text-white leading-[1.04] drop-shadow-xs"
              style={{ animationDelay: "200ms" }}
            >
              {activeSlide.title}
            </h1>

            <p
              className="animate-hero-text mt-3.5 max-w-[490px] text-sm lg:text-[15px] leading-relaxed text-[#475569] dark:text-slate-200"
              style={{ animationDelay: "280ms" }}
            >
              {activeSlide.description}
            </p>

            <div className="animate-hero-text mt-6" style={{ animationDelay: "360ms" }}>
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex items-center justify-center rounded-[30px] bg-[#1E3A8A] dark:bg-[#3B82F6] px-9 py-3 text-[13px] lg:text-[14px] font-medium text-white shadow-md transition-colors duration-200 hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] hover:shadow-lg"
              >
                {activeSlide.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Left / Right Edge Slider Controls (bottom corners on mobile, centered edges on desktop) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="group absolute left-6 bottom-5 md:bottom-auto md:left-10 md:top-1/2 z-30 md:-translate-y-1/2 flex items-center gap-2 rounded-full border border-white/25 bg-[#0B1120]/60 py-1.5 pl-2 pr-3.5 md:py-2 md:pl-2.5 md:pr-4 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-[#60A5FA] hover:bg-[#1E3A8A]/80 cursor-pointer select-none"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:bg-[#3B82F6]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </span>
        <span>Prev</span>
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="group absolute right-6 bottom-5 md:bottom-auto md:right-10 md:top-1/2 z-30 md:-translate-y-1/2 flex items-center gap-2 rounded-full border border-white/25 bg-[#0B1120]/60 py-1.5 pl-3.5 pr-2 md:py-2 md:pl-4 md:pr-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-[#60A5FA] hover:bg-[#1E3A8A]/80 cursor-pointer select-none"
      >
        <span>Next</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#3B82F6]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </span>
      </button>
    </section>
  );
}
