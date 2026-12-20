"use client";

import Image from "next/image";
import { useState } from "react";

type CategoryTab =
  | "All"
  | "Buddha Statues"
  | "Brass Idols"
  | "Pooja Lamps"
  | "Ritual Vessels";

interface LaunchProduct {
  id: string;
  name: string;
  category: Exclude<CategoryTab, "All">;
  price: string;
  originalPrice?: string;
  image: string;
  alt: string;
  badge?: string;
}

const FILTER_TABS: CategoryTab[] = [
  "All",
  "Buddha Statues",
  "Brass Idols",
  "Pooja Lamps",
  "Ritual Vessels",
];

const LAUNCH_PRODUCTS: LaunchProduct[] = [
  {
    id: "launch-natraj",
    name: "Natraj Shiva Brass Idol",
    category: "Brass Idols",
    price: "$165.00",
    image: "/images/1_1d75a35e-d086-4425-997a-692c8b8d0462.jpg",
    alt: "Natraj Shiva Dancing Brass Statue",
    badge: "New",
  },
  {
    id: "launch-vilakku",
    name: "Kuthu Vilakku Standing Lamp",
    category: "Pooja Lamps",
    price: "$78.00",
    originalPrice: "$94.00",
    image: "/images/1_c86a2650-113a-46a8-af08-7feb0b2b018e.jpg",
    alt: "Kuthu Vilakku Standing Brass Lamp",
  },
  {
    id: "launch-lotus-diya",
    name: "Sacred Lotus Brass Diya",
    category: "Pooja Lamps",
    price: "$34.00",
    image: "/images/1_bb71a0a9-65bb-47bb-9b6e-731401c108a7.jpg",
    alt: "Sacred Lotus Brass Diya",
    badge: "New",
  },
  {
    id: "launch-bronze-bell",
    name: "Hand-Cast Bronze Bell",
    category: "Ritual Vessels",
    price: "$42.00",
    image: "/images/1_8ca9be55-81ff-463e-824f-88c87e7e8144.jpg",
    alt: "Hand-Cast Bronze Temple Bell",
  },
  {
    id: "launch-buddha-gold",
    name: "Golden Meditating Buddha",
    category: "Buddha Statues",
    price: "$120.00",
    originalPrice: "$150.00",
    image: "/images/1.jpg",
    alt: "Golden Meditating Buddha Statue",
  },
  {
    id: "launch-book-stand",
    name: "Carved Wooden Book Stand",
    category: "Ritual Vessels",
    price: "$28.00",
    image: "/images/1_19063e96-1e67-485a-8e0e-5b265ec01292.jpg",
    alt: "Wooden Carved Holy Book Stand",
  },
];

const SPOTLIGHT_SIZES = ['12"', '18"', '24"'] as const;

export default function NewLaunchItemsSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("All");
  const [selectedSize, setSelectedSize] = useState<string>('18"');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleProducts = (
    activeTab === "All"
      ? LAUNCH_PRODUCTS
      : LAUNCH_PRODUCTS.filter((p) => p.category === activeTab)
  ).slice(0, 4);

  const handleAdd = (id: string) => {
    setAddedId(id);
    setTimeout(() => {
      setAddedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <section className="w-full bg-white dark:bg-[#0B1120] py-16 md:py-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Heading + Underline Filter Tabs */}
        <div className="mb-10 flex flex-col gap-6 border-b border-[#BFDBFE]/60 dark:border-slate-800 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-1 block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA]">
              New Arrivals
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-tight text-[#0F172A] dark:text-white">
              New Launch Items
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter new launch items"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-1.5 text-xs sm:text-[13px] font-medium tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#1E3A8A] dark:text-[#60A5FA] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#1E3A8A] dark:after:bg-[#60A5FA]"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Curated Grid: Left Signature Piece + Right 2x2 Studio Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Signature Release */}
          <article className="group flex flex-col justify-between bg-[#EAF2FA] dark:bg-[#111827] ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800 lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden">
              <span className="absolute left-4 top-4 z-10 bg-[#1E3A8A] dark:bg-[#3B82F6] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                Signature Release
              </span>
              <Image
                src="/images/hero-buddha-premium.jpg"
                alt="Carrara Marble and Gold Meditating Buddha Statue"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1E3A8A] dark:text-[#60A5FA]">
                  Carrara Marble · Limited Batch
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-medium leading-snug text-[#0F172A] dark:text-white">
                  Serene Marble &amp; Gold Buddha
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                  Hand-finished white Carrara stone accented with delicate brushed-gold trim on a carved lotus pedestal.
                </p>
              </div>

              <div className="mt-6 border-t border-[#BFDBFE]/60 dark:border-slate-800 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-medium text-[#0F172A] dark:text-white">
                      $145.00
                    </span>
                    <span className="text-xs text-[#475569] dark:text-slate-400 line-through">
                      $170.00
                    </span>
                  </div>

                  {/* Clean Size Pills */}
                  <div className="flex items-center gap-1.5" aria-label="Select height">
                    {SPOTLIGHT_SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#1E3A8A] text-white dark:bg-[#3B82F6]"
                              : "bg-white/80 text-[#475569] hover:text-[#0F172A] dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleAdd("spotlight-marble-buddha")}
                    className="group/btn relative inline-flex h-11 w-full items-center justify-center overflow-hidden rounded-[30px] bg-[#1E3A8A] px-7 text-xs font-medium uppercase tracking-wider text-white shadow-sm transition-colors duration-300 hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer"
                  >
                    <span
                      className={`transition-all duration-200 ${
                        addedId === "spotlight-marble-buddha"
                          ? "opacity-100"
                          : "group-hover/btn:opacity-0 group-hover/btn:-translate-y-2"
                      }`}
                    >
                      {addedId === "spotlight-marble-buddha"
                        ? "Added!"
                        : `Add To Cart · ${selectedSize}`}
                    </span>
                    {addedId !== "spotlight-marble-buddha" && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center translate-y-2 opacity-0 transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100"
                      >
                        <CartIcon className="h-4 w-4 text-white" />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Right 2x2 Clean Studio Product Grid */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {visibleProducts.map((product) => {
              const isAdded = addedId === product.id;
              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative flex flex-col justify-between overflow-hidden bg-[#EAF2FA] dark:bg-[#111827] ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800">
                    {product.badge && (
                      <span className="absolute left-3 top-3 z-10 bg-[#1E3A8A] dark:bg-[#3B82F6] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                        {product.badge}
                      </span>
                    )}

                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/70 dark:bg-slate-900/60">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex justify-center px-4 pt-3 pb-4">
                      <button
                        type="button"
                        onClick={() => handleAdd(product.id)}
                        aria-label={`Add ${product.name} to cart`}
                        className="group/btn relative inline-flex h-9 min-w-[136px] items-center justify-center overflow-hidden rounded-[30px] bg-[#1E3A8A] px-6 text-xs font-medium text-white shadow-xs transition-colors duration-300 hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer"
                      >
                        <span
                          className={`transition-all duration-200 ${
                            isAdded
                              ? "opacity-100"
                              : "group-hover/btn:opacity-0 group-hover/btn:-translate-y-2"
                          }`}
                        >
                          {isAdded ? "Added!" : "Add To Cart"}
                        </span>
                        {!isAdded && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center translate-y-2 opacity-0 transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100"
                          >
                            <CartIcon className="h-4 w-4 text-white" />
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-3.5 text-center">
                    <h3 className="font-display text-[16px] font-normal uppercase tracking-wide text-[#0F172A] dark:text-white transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                      {product.name}
                    </h3>
                    <div className="mt-1 flex items-center justify-center gap-2 text-xs sm:text-[13px]">
                      <span className="font-medium text-[#0F172A] dark:text-slate-100">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[#475569] dark:text-slate-400 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 4h2l2.4 10.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 7H6.2"
      />
      <circle cx="9.5" cy="19.2" r="1.2" fill="currentColor" />
      <circle cx="17" cy="19.2" r="1.2" fill="currentColor" />
    </svg>
  );
}
