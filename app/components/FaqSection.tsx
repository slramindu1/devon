"use client";

import Image from "next/image";
import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How are your Buddha statues handcrafted?",
    answer:
      "Each statue is sculpted by skilled artisans using traditional casting and carving techniques in solid brass, terracotta, wood, and marble, ensuring authentic detail and lasting durability.",
  },
  {
    question: "What materials are used for pooja accessories?",
    answer:
      "Our pooja accessories are crafted from pure brass, bronze, natural sandalwood, and unbleached cotton wicks, selected for traditional ritual use and everyday mindfulness.",
  },
  {
    question: "Do you offer international shipping and protective packaging?",
    answer:
      "Yes, we ship worldwide with multi-layer foam and eco-friendly cushioning so delicate idols and brassware arrive safely at your doorstep.",
  },
  {
    question: "How should I clean and maintain brass or marble idols?",
    answer:
      "Wipe marble statues gently with a soft damp cloth. For brass and bronze, use a dry microfiber cloth or mild natural lemon-and-baking-soda polish to preserve their warm patina.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden bg-white dark:bg-[#0B1120] py-20 md:py-28"
    >
      {/* Soft blue floral accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -left-16 bottom-8 h-56 w-56 text-[#3B82F6]/10"
        fill="currentColor"
      >
        <path d="M110 20c18 32 18 68 0 100-18-32-18-68 0-100zm-46 28c30 22 44 54 40 90-32-14-54-46-40-90zm92 0c14 44-8 76-40 90-4-36 10-68 40-90zm-114 54c38 4 64 26 70 62-36 4-62-18-70-62zm136 0c-8 44-34 66-70 62 6-36 32-58 70-62z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-12 md:mb-16">
          <span className="block font-script text-3xl sm:text-4xl lg:text-[38px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1.5">
            Answers
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#0F172A] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Accordion */}
          <div className="lg:col-span-6 space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden border border-[#BFDBFE] dark:border-slate-800 bg-white dark:bg-[#111827]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between px-6 sm:px-7 py-4 sm:py-5 text-left text-base sm:text-lg font-medium transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[#1E3A8A] dark:bg-[#3B82F6] text-white"
                        : "bg-[#F6FAFE] dark:bg-[#111827] text-[#0F172A] dark:text-slate-100 hover:bg-[#EAF2FA] dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>{item.question}</span>
                    <span className="ml-4 text-xl leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 sm:px-7 py-5 sm:py-6 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300 bg-white dark:bg-[#111827]">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Buddha Illustration */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[660px] lg:max-w-[740px]">
              <Image
                src="/images/Group_133224.png"
                alt="Watercolor meditating Buddha illustration"
                width={1000}
                height={850}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
