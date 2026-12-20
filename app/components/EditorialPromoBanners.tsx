import Image from "next/image";
import Link from "next/link";

export default function EditorialPromoBanners() {
  return (
    <section className="w-full bg-white dark:bg-[#0B1120] py-10 md:py-14">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Wide Editorial Banner */}
          <Link
            href="#shop"
            className="group relative lg:col-span-7 min-h-[250px] sm:min-h-[280px] overflow-hidden bg-[#0F172A] block ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800"
          >
            <Image
              src="/images/hero-blue-3.jpg"
              alt="Sacred brass statues collection"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#0F172A]/45 to-[#0F172A]/20"
            />

            {/* Editorial Hairline Crosshair Accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border-l border-t border-white/40"
            />

            <div className="relative z-10 flex h-full min-h-[250px] sm:min-h-[280px] flex-col justify-between p-7 sm:p-9">
              <div className="max-w-[300px]">
                <span className="block text-[11px] font-medium uppercase tracking-[0.28em] text-[#BFDBFE]">
                  Collection 2026
                </span>
                <p className="mt-1 font-display text-3xl sm:text-4xl font-light uppercase tracking-[0.2em] text-white/90">
                  For
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wider text-white leading-none">
                  Sanctuary
                </h3>
              </div>

              <div className="flex justify-end">
                <span className="inline-flex items-center justify-center border border-white/75 bg-[#0F172A]/40 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xs transition-colors duration-200 group-hover:bg-white group-hover:text-[#0F172A]">
                  Shop Now
                </span>
              </div>
            </div>
          </Link>

          {/* Right Framed Editorial Banner */}
          <Link
            href="#shop"
            className="group relative lg:col-span-5 min-h-[250px] sm:min-h-[280px] overflow-hidden bg-[#0F172A] block ring-1 ring-[#BFDBFE]/60 dark:ring-slate-800"
          >
            <Image
              src="/images/980_x_860-4.jpg"
              alt="Handcrafted brass pooja vessels collection"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0F172A]/55 transition-colors duration-300 group-hover:bg-[#0F172A]/45"
            />

            {/* Inset Rectangular Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-white/70"
            />

            <div className="relative z-10 flex h-full min-h-[250px] sm:min-h-[280px] flex-col items-center justify-center p-8 text-center text-white">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-white/75" />
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-white">
                  Brass
                </h3>
                <span className="h-px w-8 bg-white/75" />
              </div>

              <span className="mt-1 text-xs font-normal uppercase tracking-[0.26em] text-[#EAF2FA]">
                Collection 2026
              </span>

              <div
                className="mt-2.5 flex items-center gap-1 text-[11px] text-white/95"
                aria-label="5 out of 5 stars"
              >
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>

              <span className="mt-5 inline-flex items-center justify-center border border-white/80 bg-[#0F172A]/35 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xs transition-colors duration-200 group-hover:bg-white group-hover:text-[#0F172A]">
                Shop Now
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
