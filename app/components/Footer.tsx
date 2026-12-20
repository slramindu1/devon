import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#1E3A8A] text-white">
      <Image
        src="/images/footer-image-scaled.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_15%] opacity-15 mix-blend-luminosity pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 text-center md:text-left">
          {/* Left Column */}
          <div>
            <h3 className="font-display text-lg font-medium tracking-wide text-white">
              Contact Us
            </h3>
            <ul className="mt-4 list-none space-y-2 text-xs sm:text-[13px] text-[#EAF2FA]/90">
              <li>Gampaha</li>
              <li className="pt-1">Have Questions?</li>
              <li>0771234567</li>
            </ul>
          </div>

          {/* Center Brand Column */}
          <div className="flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-semibold tracking-[0.22em] text-white">
              DEVON
            </span>
            <p className="mt-4 max-w-[320px] text-center text-xs leading-relaxed text-[#EAF2FA]/90">
              Discover handcrafted Buddha statues, brass ritual lamps, and
              authentic meditation essentials for your sanctuary.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href="#twitter"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFDBFE]/60 text-white transition-colors hover:bg-white hover:text-[#1E3A8A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M22 5.9a8.2 8.2 0 01-2.36.65 4.12 4.12 0 001.8-2.27 8.2 8.2 0 01-2.6 1 4.1 4.1 0 00-7 3.74A11.65 11.65 0 013.4 4.7a4.1 4.1 0 001.27 5.47 4.07 4.07 0 01-1.86-.51v.05a4.1 4.1 0 003.29 4.02 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 18.4a11.62 11.62 0 006.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.35 8.35 0 0022 5.9z" />
                </svg>
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFDBFE]/60 text-white transition-colors hover:bg-white hover:text-[#1E3A8A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFDBFE]/60 text-white transition-colors hover:bg-white hover:text-[#1E3A8A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:text-right">
            <h3 className="font-display text-lg font-medium tracking-wide text-white">
              Useful Links
            </h3>
            <ul className="mt-4 list-none space-y-2 text-xs sm:text-[13px] text-[#EAF2FA]/90">
              <li>
                <Link href="/#about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#shop" className="hover:underline">
                  Pooja Accessories
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:underline">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#BFDBFE]/30 pt-6 text-[11px] sm:flex-row sm:text-xs text-[#EAF2FA]/85">
          <p>All Right Reserved &copy; 2026 DEVON</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
