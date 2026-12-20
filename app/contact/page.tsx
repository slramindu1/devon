import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import HeroHeader from "../components/HeroHeader";
import ScrollToTopButton from "../components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "Contact — DEVON",
  description:
    "Get in touch with DEVON branches in Norwich, Philippines, and Los Angeles or send us a message.",
};

const BRANCHES = [
  {
    city: "Norwich",
    address: "23 Main Street, Apt. 4, Springfield, IL 62701",
    email: "info@example.com",
    phone: "0000 - 123456789",
  },
  {
    city: "Philippines",
    address: "1213 Oak Lane, Montreal, QC H3C 1G1",
    email: "support@example.com",
    phone: "000 - 123456789",
  },
  {
    city: "Los Angels",
    address: "2020 Aspen Crescent, Victoria, BC V8W 1P6",
    email: "contact@example.com",
    phone: "000 - 123 - 456789",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1 w-full bg-[#F6FAFE] dark:bg-[#0B1120]">
      {/* Top Breadcrumb Banner with Overlaid Header */}
      <section className="relative w-full overflow-hidden bg-[#EAF2FA] dark:bg-[#111827] min-h-[300px] sm:min-h-[340px] md:min-h-[380px] flex flex-col">
        <Image
          src="/images/newsletter-image.jpg"
          alt="Meditating Buddha in peaceful mist"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center dark:opacity-50"
        />
        <div className="absolute inset-0 bg-[#F6FAFE]/45 dark:bg-[#0B1120]/65" />

        <HeroHeader />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-12 pt-6 text-center">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#0F172A] dark:text-white">
            Contact
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-2 flex items-center gap-2 text-xs sm:text-[13px] text-[#475569] dark:text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]">
              Home
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="text-[#0F172A] dark:text-white font-medium">Contact</span>
          </nav>
        </div>
      </section>

      {/* Our Branches */}
      <section className="w-full bg-white dark:bg-[#0B1120] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <h2 className="font-display text-3xl lg:text-[36px] font-medium text-[#0F172A] dark:text-white">
                Our Branches
              </h2>
              <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                Et odio pellentesque diam volutpat. Adipiscing diam donec
                adipiscing tristique risus. Turpis massa sed elementum tempus
                egestas sed.
              </p>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {BRANCHES.map((branch) => (
                <div key={branch.city} className="space-y-3">
                  <h3 className="font-display text-xl font-medium text-[#0F172A] dark:text-white">
                    {branch.city}
                  </h3>
                  <ul className="list-none space-y-2.5 text-xs sm:text-[13px] text-[#475569] dark:text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-[#1E3A8A] dark:text-[#60A5FA]">&#9679;</span>
                      <span>{branch.address}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="text-[#1E3A8A] dark:text-[#60A5FA]">&#9993;</span>
                      <a
                        href={`mailto:${branch.email}`}
                        className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                      >
                        {branch.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="text-[#1E3A8A] dark:text-[#60A5FA]">&#9742;</span>
                      <span>{branch.phone}</span>
                    </li>
                  </ul>
                  <Link
                    href="#contact-form"
                    className="inline-block text-xs font-medium text-[#1E3A8A] dark:text-[#60A5FA] underline underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    Get In Touch
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Map */}
      <section className="w-full bg-[#DCEAF7]">
        <iframe
          title="DEVON Location Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-76.65%2C39.27%2C-76.58%2C39.32&layer=mapnik"
          className="h-[380px] sm:h-[440px] lg:h-[480px] w-full border-0"
          loading="lazy"
        />
      </section>

      {/* Hello! Welcome To DEVON + Contact Form */}
      <section
        id="contact-form"
        className="w-full bg-[#EAF2FA] dark:bg-[#111827] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-[540px] mb-10">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
              Hello! Welcome To DEVON
            </h2>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
              Nisl pretium fusce id velit ut tortor pretium viverra. Massa eget
              egestas purus viverra accumsan in nisl nisi. Dignissim sodales ut
              eu sem integer vitae justo eget magna.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.3] w-full overflow-hidden shadow-sm ring-1 ring-[#BFDBFE]">
                <Image
                  src="/images/contact-image.jpg"
                  alt="Monk meditating in front of candlelit Buddha statue"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTopButton />
    </main>
  );
}
