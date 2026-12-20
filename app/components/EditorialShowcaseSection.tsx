import Image from "next/image";
import Link from "next/link";

const SHOWCASE_CARDS = [
  {
    title: "The Ultimate Sanctuary",
    subtitle: "Your Everyday Sacred Essentials, All in One Place",
    image: "/images/cat-angel.jpg",
    alt: "Handcrafted serene marble angel sculpture",
    href: "#shop",
  },
  {
    title: "Curating Your Sacred Space",
    subtitle: "Handpicked Statues & Idols for Mindful Living",
    image: "/images/708_x_1458.jpg",
    alt: "Detailed traditional carved ritual vessels in calm lighting",
    href: "#shop",
  },
  {
    title: "Pure Serenity",
    subtitle: "Timeless Artistry Meets Spiritual Calm",
    image: "/images/cat-modern.jpg",
    alt: "Modern minimalist meditating sculpture in lotus pose",
    href: "#shop",
  },
];

export default function EditorialShowcaseSection() {
  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#0B1120] py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SHOWCASE_CARDS.map((card) => (
            <div
              key={card.title}
              className="group relative flex min-h-[540px] sm:min-h-[590px] lg:min-h-[650px] flex-col justify-end overflow-hidden rounded-xl border border-[#BFDBFE]/50 dark:border-slate-800 shadow-sm"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Bottom gradient scrim matching UI reference */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#0B1120]/95 via-[#0B1120]/65 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-6 sm:p-7 lg:p-8">
                <h3 className="text-2xl sm:text-[26px] lg:text-[28px] font-bold leading-tight tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-slate-200/95">
                  {card.subtitle}
                </p>
                <div className="mt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#2563EB]"
                  >
                    <span>Shop Now</span>
                    <span aria-hidden="true">&#8599;</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
