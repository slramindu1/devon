"use client";

import Image from "next/image";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  badge?: "Sale";
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: "sandalwood-stick",
    name: "Sandalwood Stick",
    price: "$28.00",
    image: "/images/1_22bec2be-e48c-4862-a6ca-f03933583a0e.jpg",
  },
  {
    id: "holy-book-stand",
    name: "Wooden Carved Holy Book Stand",
    price: "$6.08",
    image: "/images/1_19063e96-1e67-485a-8e0e-5b265ec01292.jpg",
  },
  {
    id: "buddha-statue",
    name: "Buddha Statue",
    price: "$120.00",
    originalPrice: "$150.00",
    badge: "Sale",
    image: "/images/1.jpg",
  },
  {
    id: "brass-diya",
    name: "Brass Lotus Diya",
    price: "$34.00",
    image: "/images/1_bb71a0a9-65bb-47bb-9b6e-731401c108a7.jpg",
  },
  {
    id: "bronze-bell",
    name: "Bronze Bell",
    price: "$42.00",
    image: "/images/1_8ca9be55-81ff-463e-824f-88c87e7e8144.jpg",
  },
  {
    id: "natraj-shiva",
    name: "Natraj Shiva Dancing Statue",
    price: "$165.00",
    image: "/images/1_1d75a35e-d086-4425-997a-692c8b8d0462.jpg",
  },
  {
    id: "kuthu-vilakku",
    name: "Kuthu Vilakku",
    price: "$78.00",
    image: "/images/1_c86a2650-113a-46a8-af08-7feb0b2b018e.jpg",
  },
  {
    id: "damaru-drum",
    name: "Damaru Drum",
    price: "$54.00",
    originalPrice: "$68.00",
    badge: "Sale",
    image: "/images/1_42253f4d-ddf3-4510-be99-24d1f6dc42da.jpg",
  },
];

export default function PoojaAccessoriesSection() {
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddToCart = (id: string) => {
    setAddedId(id);
    setTimeout(() => {
      setAddedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <section id="shop" className="w-full bg-white dark:bg-[#0B1120] py-16 md:py-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-12">
          <span className="block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
            Our Products
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
            Pooja Accessories
          </h2>
        </div>

        {/* 4x2 Product Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => {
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
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Add To Cart Button */}
                  <div className="flex justify-center px-4 pt-3 pb-5">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product.id)}
                      aria-label={`Add ${product.name} to cart`}
                      className="group/btn relative inline-flex h-10 min-w-[144px] items-center justify-center overflow-hidden rounded-[30px] bg-[#1E3A8A] px-7 text-xs font-medium text-white shadow-sm transition-colors duration-300 hover:bg-[#1D4ED8] cursor-pointer"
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
