import Image from "next/image";
import Link from "next/link";

const RITUAL_CARDS = [
  {
    title: "Religious Service",
    description:
      "Sacred evening diya lighting and devotional offerings crafted to bring peace and positive energy.",
    image: "/images/img-3.jpg",
    alt: "Lighting evening diya candles",
  },
  {
    title: "Nun Meditation",
    description:
      "Orci malesuada dolor ac diam congue suscipit. Proin a pellentesque tellus. Etiam facilisis lectus arcu.",
    image: "/images/img-4.jpg",
    alt: "Peaceful temple meditation",
  },
  {
    title: "Yoga & Harmony",
    description:
      "Mindful breathing and daily yoga practice supported by natural incense and serene surroundings.",
    image: "/images/img-5.jpg",
    alt: "Group yoga and mindfulness practice",
  },
  {
    title: "Yajna Ritual",
    description:
      "Traditional sacred fire offerings with pure brass vessels, sandalwood, and aromatic herbs.",
    image: "/images/3.jpg",
    alt: "Traditional sacred fire ritual",
  },
];

export default function RitualCategoriesSection() {
  return (
    <section className="w-full bg-white">
      <div className="grid w-full grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {RITUAL_CARDS.map((card) => (
          <Link
            key={card.title}
            href="#shop"
            className="group relative aspect-[4/3.1] w-full overflow-hidden bg-[#DCEAF7] block"
          >
            <Image
              src={card.image}
              alt={card.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {/* Deep navy gradient scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-[#0F172A]/15 to-transparent transition-colors duration-300 group-hover:bg-[#0F172A]/60" />

            <div className="absolute inset-x-5 bottom-5 z-10 text-white">
              <h3 className="font-display text-lg sm:text-xl font-medium tracking-wide transition-transform duration-300 group-hover:-translate-y-1">
                {card.title}
              </h3>

              <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                <div className="overflow-hidden">
                  <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#EAF2FA]">
                    {card.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2.5 text-xs font-medium text-[#BFDBFE]">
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
                    <span>Shop Now</span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
