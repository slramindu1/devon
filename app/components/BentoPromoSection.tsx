import Image from "next/image";
import Link from "next/link";

export default function BentoPromoSection() {
  return (
    <section className="w-full bg-[#F6FAFE] dark:bg-[#0B1120] py-16 md:py-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-1 block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA]">
              Curated Living
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-tight text-[#0F172A] dark:text-white">
              Sanctuary Editions
            </h2>
          </div>

          <Link
            href="#shop"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#1E3A8A] dark:text-[#60A5FA] transition-colors hover:text-[#1D4ED8] dark:hover:text-white"
          >
            <span>View Full Collection</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>

        {/* Asymmetric 12-Column Architectural Bento */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Hero Feature Card (7 cols) */}
          <Link
            href="#shop"
            className="group relative flex min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] items-end justify-end overflow-hidden rounded-xl border border-[#BFDBFE]/70 dark:border-slate-800 bg-[#EAF2FA] dark:bg-[#111827] lg:col-span-7"
          >
            <Image
              src="/images/hero-buddha-premium.jpg"
              alt="White Carrara marble meditating Buddha statue with brushed-gold robe trim"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Floating Frosted Architectural Inset Panel */}
            <div className="relative z-10 m-4 sm:m-6 w-full max-w-[360px] rounded-lg border border-white/70 dark:border-slate-700/70 bg-white/90 dark:bg-[#0F172A]/90 p-6 sm:p-7 backdrop-blur-md shadow-[0_16px_40px_rgba(15,23,42,0.12)] transition-transform duration-300 group-hover:-translate-y-1">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1E3A8A] dark:text-[#60A5FA]">
                Sanctuary Edition · Save 25%
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-medium leading-snug text-[#0F172A] dark:text-white">
                Carrara Marble &amp; Gold
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                Hand-carved stone centerpieces sculpted to anchor quiet, sunlit interiors.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 border-b border-[#1E3A8A]/40 dark:border-[#60A5FA]/50 pb-0.5 text-xs font-medium text-[#1E3A8A] dark:text-[#60A5FA] transition-colors group-hover:border-[#1D4ED8] group-hover:text-[#1D4ED8]">
                <span>Explore Edition</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </span>
            </div>
          </Link>

          {/* Right Stacked Editorial Column (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Top Stacked Card */}
            <Link
              href="#shop"
              className="group relative flex min-h-[258px] flex-1 flex-col justify-end overflow-hidden rounded-xl border border-[#BFDBFE]/70 dark:border-slate-800 bg-[#0F172A]"
            >
              <Image
                src="/images/hero-zen-wood-brass.jpg"
                alt="Handcrafted dark wood and brushed-bronze Buddha statue in Zen garden"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-[#0B1120]/35 to-transparent"
              />
              <span className="absolute right-5 top-5 z-10 rounded-full border border-white/25 bg-[#0B1120]/50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-200 backdrop-blur-sm">
                Artisan Series
              </span>

              <div className="relative z-10 p-6 sm:p-7">
                <h3 className="font-display text-2xl font-medium leading-tight text-white">
                  Sacred Wood &amp; Bronze
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-200/90">
                  Timeless heirloom carvings with warm patina finishes.
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#93C5FD] transition-colors group-hover:text-white">
                  <span>Discover Craft</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>

            {/* Bottom Stacked Card */}
            <Link
              href="#shop"
              className="group relative flex min-h-[258px] flex-1 flex-col justify-end overflow-hidden rounded-xl border border-[#BFDBFE]/70 dark:border-slate-800 bg-[#EAF2FA] dark:bg-[#111827]"
            >
              <Image
                src="/images/deals-blue-voucher.jpg"
                alt="Handcrafted brass Ganesha idol with DEVON sanctuary gift voucher"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-[#0B1120]/35 to-transparent"
              />
              <span className="absolute right-5 top-5 z-10 rounded-full border border-white/25 bg-[#0B1120]/50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-200 backdrop-blur-sm">
                Gifting &amp; Ritual
              </span>

              <div className="relative z-10 p-6 sm:p-7">
                <h3 className="font-display text-2xl font-medium leading-tight text-white">
                  Curated Brass &amp; Gift Sets
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-200/90">
                  Thoughtful ritual pieces and sanctuary gift vouchers.
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#93C5FD] transition-colors group-hover:text-white">
                  <span>Shop Gift Editions</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
