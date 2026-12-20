"use client";

import Image from "next/image";
import { useState } from "react";
import Footer from "./Footer";

export default function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Newsletter Section */}
      <section className="relative flex min-h-[420px] md:min-h-[500px] lg:min-h-[560px] w-full items-center overflow-hidden bg-[#EAF2FA] dark:bg-[#0B1120] py-20 md:py-28">
        <Image
          src="/images/newsletter-image.jpg"
          alt="Meditating Buddha statue in serene mist"
          fill
          sizes="100vw"
          className="object-cover object-[center_25%] opacity-85 dark:opacity-50"
        />
        <div className="absolute inset-0 bg-[#F6FAFE]/55 dark:bg-[#0B1120]/65" />

        <div className="relative z-10 mx-auto max-w-[680px] px-6 text-center">
          <span className="block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
            Newsletter
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
            Sign Up Our Mailbox
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#475569] dark:text-slate-300">
            Subscribe to receive updates on new handcrafted Buddha statues,
            seasonal offers, and mindfulness guides.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-[480px] flex-row items-center gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-11 min-w-0 flex-1 rounded-[30px] border border-[#BFDBFE] dark:border-slate-700 bg-white dark:bg-[#111827] px-5 text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
            />
            <button
              type="submit"
              className="h-11 shrink-0 rounded-[30px] bg-[#1E3A8A] dark:bg-[#3B82F6] px-6 sm:px-7 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] cursor-pointer"
            >
              {subscribed ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}
