import Image from "next/image";
import Link from "next/link";

export default function HandcraftBannerSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F172A] min-h-[400px] md:min-h-[500px] lg:min-h-[560px] flex items-center">
      <Image
        src="/images/craft-banner-blue.jpg"
        alt="Handcrafted brass Ganesha statue with oil lamps and temple bell on deep navy twilight"
        fill
        sizes="100vw"
        className="object-cover object-left"
      />
      {/* Deep navy scrim on right for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/20 via-[#0F172A]/45 to-[#0F172A]/75"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-16">
        <div className="ml-auto max-w-[540px] lg:max-w-[580px] text-white">
          <span className="block font-script text-3xl sm:text-4xl lg:text-[42px] leading-none text-[#BFDBFE] mb-1.5">
            Divine Craft
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-medium leading-[1.08] text-white">
            Handcraft Pooja Products
          </h2>
          <p className="mt-4 max-w-[500px] text-sm sm:text-base leading-relaxed text-[#EAF2FA]/90">
            Celebrate tradition with artisan-made brass bells, oil diyas, and
            auspicious Ganesha idols crafted for daily worship.
          </p>
          <div className="mt-7">
            <Link
              href="#shop"
              className="inline-flex items-center justify-center rounded-[30px] bg-[#1E3A8A] px-10 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-[#1D4ED8] hover:shadow-md"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
