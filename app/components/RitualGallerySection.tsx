"use client";

import Image from "next/image";
import { useState } from "react";

type RitualCategory =
  | "All"
  | "Buddha Statue"
  | "Agarbatti"
  | "Pooja Lamps"
  | "Copper Lota";

interface GalleryItem {
  src: string;
  alt: string;
  label: string;
  category: Exclude<RitualCategory, "All">;
  aspect: string;
}

const FILTER_TABS: RitualCategory[] = [
  "All",
  "Buddha Statue",
  "Agarbatti",
  "Pooja Lamps",
  "Copper Lota",
];

const GALLERY_COLUMNS: GalleryItem[][] = [
  [
    {
      src: "/images/Mask_group.jpg",
      alt: "Traditional diya and pooja bell",
      label: "Aarti Diya",
      category: "Pooja Lamps",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/980_x_860-1.jpg",
      alt: "Evening prayer offering with flowers",
      label: "Sandhya Pooja",
      category: "Pooja Lamps",
      aspect: "aspect-[4/3]",
    },
  ],
  [
    {
      src: "/images/AdobeStock_390870774_1.jpg",
      alt: "Hands in prayer holding rudraksha mala beads",
      label: "Japa Mala",
      category: "Agarbatti",
      aspect: "aspect-[3/4.6]",
    },
  ],
  [
    {
      src: "/images/980_x_860-2.jpg",
      alt: "Sacred thali with rose petals and diya",
      label: "Pushpa Archana",
      category: "Copper Lota",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/980_x_860-3.jpg",
      alt: "Row of golden Buddha statues",
      label: "Samatha",
      category: "Buddha Statue",
      aspect: "aspect-[4/3]",
    },
  ],
  [
    {
      src: "/images/980_x_860-4.jpg",
      alt: "Brass pooja lamps and copper lota",
      label: "Copper Lota",
      category: "Copper Lota",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/980_x_860-5.jpg",
      alt: "Traditional ceremony drums",
      label: "Damaru Rhythm",
      category: "Agarbatti",
      aspect: "aspect-[4/3]",
    },
  ],
  [
    {
      src: "/images/980_x_860-6.jpg",
      alt: "Glowing diya lamp",
      label: "Deepa Jyoti",
      category: "Pooja Lamps",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/2.jpg",
      alt: "Carved Ganesha idol with incense smoke",
      label: "Vighnaharta",
      category: "Buddha Statue",
      aspect: "aspect-[4/3]",
    },
  ],
  [
    {
      src: "/images/708_x_1458.jpg",
      alt: "Tibetan singing bowls for sound healing",
      label: "Singing Bowl",
      category: "Agarbatti",
      aspect: "aspect-[3/4.6]",
    },
  ],
];

export default function RitualGallerySection() {
  const [activeTab, setActiveTab] = useState<RitualCategory>("All");

  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#111827] py-16 md:py-24">
      <div className="w-full px-4 sm:px-6 text-center">
        {/* Heading */}
        <div className="mb-7">
          <span className="block font-script text-3xl sm:text-4xl lg:text-[38px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1.5">
            Our Gallery
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-medium text-[#0F172A] dark:text-white">
            Special Ritual Products
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-7 sm:gap-10">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3 text-sm sm:text-[15px] transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#1E3A8A] dark:text-[#60A5FA] font-medium"
                    : "text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                }`}
              >
                {tab}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 flex items-center justify-center gap-1 text-[#3B82F6]">
                    <span className="h-px w-3 bg-[#1E3A8A]/60" />
                    <span className="text-[10px] leading-none">&#10048;</span>
                    <span className="h-px w-3 bg-[#1E3A8A]/60" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless Collage Grid on All, Filtered Grid on Category */}
      {activeTab === "All" ? (
        <div className="grid w-full grid-cols-2 gap-0 sm:grid-cols-3 lg:grid-cols-6">
          {GALLERY_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-0">
              {col.map((img) => (
                <div
                  key={img.src}
                  className={`group relative w-full overflow-hidden bg-[#DCEAF7] ${img.aspect}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16.66vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center gap-2.5 text-white opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="text-xs sm:text-[13px] font-normal tracking-wide">
                      {img.label}
                    </span>
                    <svg
                      viewBox="0 0 36 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.2}
                      aria-hidden="true"
                      className="h-2.5 w-7 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M1 5h34m0 0l-4-4m4 4l-4 4"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {GALLERY_COLUMNS.flat()
            .filter((img) => img.category === activeTab)
            .map((img) => (
              <div
                key={img.src}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#DCEAF7]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center gap-2.5 text-white opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span className="text-xs sm:text-[13px] font-normal tracking-wide">
                    {img.label}
                  </span>
                  <svg
                    viewBox="0 0 36 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.2}
                    aria-hidden="true"
                    className="h-2.5 w-7 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 5h34m0 0l-4-4m4 4l-4 4"
                    />
                  </svg>
                </div>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
