"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

interface MegaMenuColumn {
  heading: string;
  items: { label: string; href: string }[];
}

const SHOP_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "MEDITATION",
    items: [
      { label: "Vipassanā", href: "/#shop" },
      { label: "Zazen", href: "/#shop" },
      { label: "Mindfulness", href: "/#shop" },
      { label: "Samatha-Vipassana", href: "/#shop" },
      { label: "Focused Attention", href: "/#shop" },
    ],
  },
  {
    heading: "YOGA",
    items: [
      { label: "Hatha Yoga", href: "/#shop" },
      { label: "Kundalini Yoga", href: "/#shop" },
      { label: "Yin Yoga", href: "/#shop" },
      { label: "Jivamukti Yoga", href: "/#shop" },
      { label: "Vini-Yoga", href: "/#shop" },
    ],
  },
  {
    heading: "HEALING METHODS",
    items: [
      { label: "Aromatherapy", href: "/#shop" },
      { label: "Naturopathy", href: "/#shop" },
      { label: "Homeopathy", href: "/#shop" },
      { label: "Hypnotherapy", href: "/#shop" },
      { label: "Reflexology", href: "/#shop" },
    ],
  },
  {
    heading: "INSTRUMENT",
    items: [
      { label: "Crystal Singing Bowls", href: "/#shop" },
      { label: "Gongs", href: "/#shop" },
      { label: "Koshi Chimes", href: "/#shop" },
      { label: "Monochord", href: "/#shop" },
      { label: "Tingsha Cymbals", href: "/#shop" },
    ],
  },
];

const PAGES_ITEMS = [
  { label: "Our Craftsmanship", href: "/#about" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function HeroHeader() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<"shop" | "pages" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const isContact = pathname === "/contact";

  return (
    <header className="relative z-30 w-full text-[#0F172A] dark:text-[#F8FAFC]">
      {/* Top Contact / Utility Bar */}
      <div className="hidden md:block w-full px-6 lg:px-14 xl:px-24">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between border-b border-[#0F172A]/20 dark:border-slate-700/70 px-2 lg:px-8 py-2.5 text-[14px] lg:text-[15px] font-normal text-[#0F172A] dark:text-slate-200">
          <p className="truncate">
            Reach us: Gampaha
          </p>
          <p className="whitespace-nowrap">
            Call Us:{" "}
            <a
              href="tel:0771234567"
              className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
            >
              0771234567
            </a>
          </p>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div
        className={`w-full transition-all duration-200 ${
          isSticky
            ? "fixed top-0 inset-x-0 z-50 bg-[#F6FAFE]/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-b border-[#BFDBFE] dark:border-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.06)]"
            : "relative"
        }`}
      >
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between py-3.5 md:py-4">
            {/* Brand Wordmark: DEVON */}
            <Link
              href="/"
              className="relative flex shrink-0 items-center gap-3 text-[#0F172A] dark:text-white transition-opacity hover:opacity-80"
              aria-label="DEVON Home"
            >
              <LotusMark className="h-10 w-10 sm:h-11 sm:w-11 text-[#1E3A8A] dark:text-[#60A5FA]" />
              <span className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.22em] text-[#0F172A] dark:text-white">
                DEVON
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 lg:gap-10 text-[15px] lg:text-[16px] font-normal text-[#0F172A] dark:text-slate-200"
            >
              <Link
                href="/"
                className={`transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] ${
                  isHome ? "text-[#1E3A8A] dark:text-[#60A5FA] font-medium" : ""
                }`}
              >
                Home
              </Link>

              {/* Shop Mega Menu Trigger */}
              <div
                onMouseEnter={() => setOpenDropdown("shop")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "shop" ? null : "shop")
                  }
                  aria-expanded={openDropdown === "shop"}
                  className={`flex items-center gap-1 py-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] cursor-pointer ${
                    openDropdown === "shop" ? "text-[#1E3A8A] dark:text-[#60A5FA]" : ""
                  }`}
                >
                  <span>Shop</span>
                  <ChevronDownIcon className="h-3 w-3 opacity-75" />
                </button>

                {/* Full-Width Light Blue / Dark Slate Mega Menu */}
                {openDropdown === "shop" && (
                  <div className="absolute inset-x-4 sm:inset-x-8 lg:inset-x-14 top-full z-50 pt-0.5">
                    <div className="w-full bg-[#EAF2FA] dark:bg-[#111827] px-8 py-9 shadow-xl ring-1 ring-[#BFDBFE] dark:ring-slate-800">
                      <div className="grid grid-cols-5 items-start gap-8">
                        {SHOP_MEGA_MENU.map((col) => (
                          <div key={col.heading}>
                            <h3 className="font-display text-sm lg:text-[15px] font-semibold tracking-wider text-[#0F172A] dark:text-white">
                              {col.heading}
                            </h3>
                            <ul className="mt-4 list-none space-y-2.5">
                              {col.items.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="group/item flex items-center gap-2.5 text-xs sm:text-[13px] text-[#475569] dark:text-slate-300 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full border border-[#3B82F6] transition-colors group-hover/item:bg-[#3B82F6]" />
                                    <span>{item.label}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}

                        {/* Right Promo Image */}
                        <div className="relative aspect-[4/3.2] w-full overflow-hidden bg-white dark:bg-slate-800 shadow-sm ring-1 ring-[#BFDBFE] dark:ring-slate-700">
                          <Image
                            src="/images/creedy.jpg"
                            alt="Daily Relaxation Meditation"
                            fill
                            sizes="240px"
                            className="object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/#about"
                className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                About
              </Link>

              {/* Pages Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("pages")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "pages" ? null : "pages")
                  }
                  aria-expanded={openDropdown === "pages"}
                  className="flex items-center gap-1 py-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] cursor-pointer"
                >
                  <span>Pages</span>
                  <ChevronDownIcon className="h-3 w-3 opacity-75" />
                </button>
                {openDropdown === "pages" && (
                  <div className="absolute left-0 top-full z-50 pt-2">
                    <div className="w-48 rounded-md bg-white dark:bg-[#111827] py-1.5 shadow-lg ring-1 ring-[#BFDBFE] dark:ring-slate-800">
                      {PAGES_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs sm:text-[13px] text-[#0F172A] dark:text-slate-200 transition-colors hover:bg-[#EAF2FA] dark:hover:bg-slate-800 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className={`transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] ${
                  isContact ? "text-[#1E3A8A] dark:text-[#60A5FA] font-medium" : ""
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Utility Icons + Light/Dark Switch */}
            <div className="flex items-center gap-3.5 sm:gap-4 text-[#0F172A] dark:text-slate-200">
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                className="p-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] cursor-pointer"
              >
                <SearchIcon className="h-[18px] w-[18px]" />
              </button>

              <Link
                href="/#shop"
                aria-label="Shopping cart"
                className="relative p-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                <CartIcon className="h-[18px] w-[18px]" />
              </Link>

              <Link
                href="/contact"
                aria-label="User account"
                className="p-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
              >
                <UserIcon className="h-[18px] w-[18px]" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="h-5 w-5" />
                ) : (
                  <MenuIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="pb-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                }}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-sm ring-1 ring-[#BFDBFE] max-w-md ml-auto"
              >
                <SearchIcon className="h-4 w-4 text-[#475569]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Buddha statues, brass idols..."
                  className="w-full bg-transparent text-xs text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="text-xs font-medium text-[#1E3A8A] hover:text-[#1D4ED8] cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="md:hidden rounded-lg bg-white p-4 shadow-lg ring-1 ring-[#BFDBFE] space-y-2 text-sm font-medium text-[#0F172A]"
            >
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 hover:text-[#1D4ED8]"
              >
                Home
              </Link>
              <Link
                href="/#shop"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 hover:text-[#1D4ED8]"
              >
                Shop
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 hover:text-[#1D4ED8]"
              >
                About
              </Link>
              <Link
                href="/#pages"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 hover:text-[#1D4ED8]"
              >
                Pages
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 hover:text-[#1D4ED8]"
              >
                Contact
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

function LotusMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 5c-2.8 4-2.8 8.5 0 12 2.8-3.5 2.8-8 0-12z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 17c-4.5-1.2-7.5-4.4-8.5-8.5 4.2.8 7 3.8 8.5 8.5zm0 0c4.5-1.2 7.5-4.4 8.5-8.5-4.2.8-7 3.8-8.5 8.5z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 21.5c3.2 2.2 6.8 3.2 10 3.2s6.8-1 10-3.2"
      />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 4h2l2.4 10.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 7H6.2"
      />
      <circle cx="9.5" cy="19" r="1.2" />
      <circle cx="17" cy="19" r="1.2" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 19.5c0-3.2 3.1-5 7-5s7 1.8 7 5"
      />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
