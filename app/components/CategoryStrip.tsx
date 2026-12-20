import Image from "next/image";

interface CategoryFeature {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const FEATURES: CategoryFeature[] = [
  {
    title: "Rudraksha",
    description: "Natural spiritual prayer beads for daily meditation and focus.",
    image: "/images/AdobeStock_52500192_1_copy_1.png",
    alt: "Rudraksha prayer beads",
  },
  {
    title: "Birthstones",
    description: "Authentic amethyst & healing crystals for positive energy.",
    image: "/images/AdobeStock_221278504_copy_1.png",
    alt: "Purple amethyst birthstone crystal",
  },
  {
    title: "Buddha Statue",
    description: "Hand-finished spiritual idols crafted for serenity & peace.",
    image: "/images/AdobeStock_433215325_copy_1.png",
    alt: "Handcrafted meditating Buddha statue",
  },
];

export default function CategoryStrip() {
  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#111827] py-12 md:py-14">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {FEATURES.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-start md:justify-center gap-5"
            >
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[#EAF2FA] dark:bg-slate-800 ring-1 ring-[#BFDBFE]/60 dark:ring-slate-700">
                <Image
                  src="/images/circle.png"
                  alt=""
                  fill
                  sizes="112px"
                  aria-hidden="true"
                  className="pointer-events-none object-contain invert dark:invert-0 opacity-10 mix-blend-multiply dark:mix-blend-screen"
                />
                <div className="relative z-10 h-16 w-16 sm:h-20 sm:w-20">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="max-w-[220px]">
                <h3 className="font-display text-xl font-medium text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
