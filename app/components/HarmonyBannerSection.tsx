import Image from "next/image";
import Link from "next/link";

export default function HarmonyBannerSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F172A] min-h-[440px] md:min-h-[540px] lg:min-h-[600px] flex items-center">
      {/* Left-anchored background image to prevent left-edge clipping */}
      <Image
        src="/images/Group_133223.png"
        alt="Incense sticks and woman meditating in peaceful sanctuary"
        fill
        sizes="100vw"
        className="object-cover object-left"
      />
      {/* Deep navy gradient scrim on right for high-contrast copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0F172A]/35 to-[#0F172A]/75"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 py-16">
        <div className="ml-auto max-w-[560px] lg:max-w-[600px] text-white">
          <span className="block font-script text-3xl sm:text-4xl lg:text-[42px] leading-none text-[#BFDBFE] mb-1.5">
            Meditation
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-medium leading-[1.08] text-white">
            Bringing Your Body And Soul Into Harmony
          </h2>
          <p className="mt-4 max-w-[520px] text-sm sm:text-base leading-relaxed text-[#EAF2FA]/90">
            Pure botanical incense and handcrafted spiritual essentials crafted
            to deepen your meditation practice and cleanse your living space.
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
