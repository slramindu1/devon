import Image from "next/image";
import Link from "next/link";

const COLLECTIONS = [
  {
    title: "Buddha Statues",
    subtitle: "Peace & Serenity",
    image: "/images/1.jpg",
    alt: "Handcrafted golden meditating Buddha statue",
    href: "#shop",
    motif: "lotus" as const,
  },
  {
    title: "Deity Statues",
    subtitle: "Divine Blessings",
    image: "/images/1_1d75a35e-d086-4425-997a-692c8b8d0462.jpg",
    alt: "Traditional handcrafted brass deity sculpture",
    href: "#shop",
    motif: "arch" as const,
  },
  {
    title: "Angel & Sacred Statues",
    subtitle: "Faith & Hope",
    image: "/images/cat-angel.jpg",
    alt: "Carved white marble angel statue",
    href: "#shop",
    motif: "cross" as const,
  },
];

export default function CollectionBannerStrip() {
  return (
    <section
      aria-label="Signature Statue Collections"
      className="relative z-20 w-full bg-[#F6FAFE] dark:bg-[#0B1120] pt-8 pb-4 md:pt-10 md:pb-6"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {COLLECTIONS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative flex h-[136px] sm:h-[148px] items-center overflow-hidden rounded-xl border border-[#BFDBFE]/80 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B82F6]/60 hover:shadow-[0_14px_32px_rgba(30,58,138,0.08)] dark:hover:border-[#3B82F6]/50"
            >
              {/* Left Framed Sculpture Visual */}
              <div className="relative h-full w-[124px] sm:w-[138px] shrink-0 overflow-hidden bg-[#EAF2FA] dark:bg-[#0F172A] border-r border-[#BFDBFE]/50 dark:border-slate-800">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="140px"
                  className={
                    item.motif === "cross"
                      ? "object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      : "object-contain p-2.5 transition-transform duration-500 group-hover:scale-105"
                  }
                />
              </div>

              {/* Right Editorial Copy */}
              <div className="relative z-10 flex flex-1 flex-col justify-center px-5 sm:px-6">
                <h3 className="font-display text-xl sm:text-[22px] font-medium leading-tight text-[#0F172A] dark:text-white transition-colors group-hover:text-[#1E3A8A] dark:group-hover:text-[#60A5FA]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#475569] dark:text-slate-400">
                  {item.subtitle}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] dark:text-[#60A5FA]">
                  <span>View Collection</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>

              {/* Subtle Architectural Line-Art Watermark */}
              <MotifWatermark motif={item.motif} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function MotifWatermark({ motif }: { motif: "lotus" | "arch" | "cross" }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-3 -right-3 text-[#1E3A8A]/[0.06] dark:text-[#60A5FA]/[0.08] transition-transform duration-500 group-hover:scale-105"
    >
      {motif === "lotus" && (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.3} className="h-24 w-24">
          <path d="M32 10c-5 8-7 16-7 24 0 6 3 11 7 14 4-3 7-8 7-14 0-8-2-16-7-24z" />
          <path d="M25 36c-7-4-14-3-18 2 4 7 11 11 18 10" />
          <path d="M39 36c7-4 14-3 18 2-4 7-11 11-18 10" />
        </svg>
      )}
      {motif === "arch" && (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.3} className="h-24 w-24">
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="32" r="10" />
          <path d="M32 8v8M32 48v8M8 32h8M48 32h8" />
        </svg>
      )}
      {motif === "cross" && (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.3} className="h-24 w-24">
          <path d="M32 10v44M18 24h28" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
