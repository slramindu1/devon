import Image from "next/image";
import Link from "next/link";

export default function SpecialDealsSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-white dark:bg-[#0B1120] py-16 md:py-22"
    >
      {/* Subtle blue floral/lotus motif on left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -left-14 top-6 h-56 w-56 text-[#3B82F6]/10"
        fill="currentColor"
      >
        <path d="M110 20c18 32 18 68 0 100-18-32-18-68 0-100zm-46 28c30 22 44 54 40 90-32-14-54-46-40-90zm92 0c14 44-8 76-40 90-4-36 10-68 40-90zm-114 54c38 4 64 26 70 62-36 4-62-18-70-62zm136 0c-8 44-34 66-70 62 6-36 32-58 70-62z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Content */}
          <div className="md:col-span-5 lg:col-span-5">
            <span className="block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1.5">
              Special Deals
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] text-[#0F172A] dark:text-white">
              Get 10% Offer On Order Statues
            </h2>
            <p className="mt-4 max-w-[430px] text-sm leading-relaxed text-[#475569] dark:text-slate-300">
              Discover sacred handcrafted brass, wood, and marble statues
              designed to bring calm, mindfulness, and timeless spiritual
              beauty into your home sanctuary.
            </p>
            <div className="mt-7">
              <Link
                href="#shop"
                className="inline-flex items-center justify-center rounded-[30px] bg-[#1E3A8A] dark:bg-[#3B82F6] px-8 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] hover:shadow-md"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* Right Gift Voucher + Ganesha Image */}
          <div className="md:col-span-7 lg:col-span-7">
            <div className="relative mx-auto w-full max-w-[680px] overflow-hidden bg-[#EAF2FA] shadow-sm ring-1 ring-[#BFDBFE]">
              <Image
                src="/images/deals-blue-voucher.jpg"
                alt="Gift voucher card with handcrafted brass Ganesha statue on cool-blue linen"
                width={1000}
                height={750}
                className="h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
