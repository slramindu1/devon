"use client";

import Image from "next/image";
import { useState } from "react";

interface FeaturedProduct {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  badge?: "Sale" | "Featured";
  image: string;
  alt: string;
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: "golden-meditating-buddha",
    name: "Golden Meditating Buddha",
    price: "$145.00",
    originalPrice: "$175.00",
    badge: "Sale",
    image: "/images/1.jpg",
    alt: "Golden Meditating Buddha Statue",
  },
  {
    id: "natraj-brass-sculpture",
    name: "Natraj Brass Sculpture",
    price: "$165.00",
    badge: "Featured",
    image: "/images/1_1d75a35e-d086-4425-997a-692c8b8d0462.jpg",
    alt: "Natraj Brass Sculpture",
  },
  {
    id: "royal-kuthu-vilakku",
    name: "Royal Kuthu Vilakku",
    price: "$78.00",
    image: "/images/1_c86a2650-113a-46a8-af08-7feb0b2b018e.jpg",
    alt: "Royal Kuthu Vilakku Lamp",
  },
  {
    id: "sacred-lotus-diya",
    name: "Sacred Lotus Brass Diya",
    price: "$34.00",
    originalPrice: "$44.00",
    badge: "Sale",
    image: "/images/1_bb71a0a9-65bb-47bb-9b6e-731401c108a7.jpg",
    alt: "Sacred Lotus Brass Diya",
  },
];

export default function FeaturedProductsSection() {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (id: string) => {
    setAddedId(id);
    setTimeout(() => {
      setAddedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#0B1120] pb-16 pt-2 md:pb-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading matching Pooja Accessories */}
        <div className="mb-10 text-center md:mb-12">
          <span className="mb-1 block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA]">
            Handpicked Favorites
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
            Featured Products
          </h2>
        </div>

        {/* 4-Column Editorial Product Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => {
            const isAdded = addedId === product.id;
            return (
              <article key={product.id} className="group flex flex-col">
                {/* Product Card Box */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#EAF2FA] dark:bg-[#111827] ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800">
                  {product.badge && (
                    <span className="absolute left-3 top-3 z-10 bg-[#1E3A8A] dark:bg-[#3B82F6] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                      {product.badge}
                    </span>
                  )}

                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-white/60 dark:bg-slate-900/60">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Add To Cart Button with hover cart icon */}
                  <div className="flex justify-center px-4 pt-3 pb-5">
                    <button
                      type="button"
                      onClick={() => handleAdd(product.id)}
                      aria-label={`Add ${product.name} to cart`}
                      className="group/btn relative inline-flex h-10 min-w-[144px] items-center justify-center overflow-hidden rounded-[30px] bg-[#1E3A8A] px-7 text-xs font-medium text-white shadow-sm transition-colors duration-300 hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] cursor-pointer"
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

                {/* Product Details */}
                <div className="pt-4 text-center">
                  <h3 className="font-display text-[17px] font-normal uppercase tracking-wide text-[#0F172A] dark:text-white transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                    {product.name}
                  </h3>

                  {/* 5-Star Rating */}
                  <div
                    className="mt-1.5 flex items-center justify-center gap-1 text-[11px] text-[#3B82F6]"
                    aria-label="5 out of 5 stars"
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>

                  {/* Price */}
                  <div className="mt-1.5 flex items-center justify-center gap-2 text-xs sm:text-[13px]">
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
