import Image from "next/image";
import Link from "next/link";

interface CategoryCard {
  title: string;
  count: string;
  image: string;
  alt: string;
  href: string;
}

const CATEGORIES: CategoryCard[] = [
  {
    title: "Buddha Statues",
    count: "24 Sculptures",
    image: "/images/1.jpg",
    alt: "Handcrafted golden Buddha statue",
    href: "#shop",
  },
  {
    title: "Deity Idols",
    count: "18 Sculptures",
    image: "/images/1_1d75a35e-d086-4425-997a-692c8b8d0462.jpg",
    alt: "Traditional brass Natraj Shiva statue",
    href: "#shop",
  },
  {
    title: "Pooja Lamps",
    count: "15 Pieces",
    image: "/images/1_c86a2650-113a-46a8-af08-7feb0b2b018e.jpg",
    alt: "Handcrafted brass Kuthu Vilakku lamp",
    href: "#shop",
  },
  {
    title: "Sacred Rituals",
    count: "12 Pieces",
    image: "/images/1_8ca9be55-81ff-463e-824f-88c87e7e8144.jpg",
    alt: "Traditional bronze temple bell",
    href: "#shop",
  },
];

export default function ShopByCategorySection() {
  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#0B1120] py-16 md:py-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Section Heading matching Pooja Accessories */}
        <div className="mb-10 text-center md:mb-12">
          <span className="mb-1 block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA]">
            Curated Collections
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
            Shop By Category
          </h2>
        </div>

        {/* 4-Column Editorial Category Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group flex flex-col"
            >
              {/* Studio Card Box */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-[#EAF2FA] dark:bg-[#111827] ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800">
                <div className="relative aspect-square w-full overflow-hidden bg-white/70 dark:bg-slate-900/60">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Centered Pill Button */}
                <div className="flex justify-center px-4 pt-3 pb-5">
                  <span className="inline-flex h-10 min-w-[144px] items-center justify-center rounded-[30px] bg-[#1E3A8A] px-7 text-xs font-medium text-white shadow-sm transition-colors duration-300 group-hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:group-hover:bg-[#2563EB]">
                    Explore
                  </span>
                </div>
              </div>

              {/* Category Details */}
              <div className="pt-4 text-center">
                <h3 className="font-display text-[17px] font-normal uppercase tracking-wide text-[#0F172A] dark:text-white transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#475569] dark:text-slate-400">
                  {category.count}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
