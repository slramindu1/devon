"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    e.currentTarget.reset();
    setAgreed(false);
  };

  return (
    <div>
      <span className="block font-script text-2xl sm:text-[28px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
        Contact Us
      </span>
      <h3 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-medium leading-tight text-[#0F172A] dark:text-white">
        Have Question? Get In Touch!
      </h3>

      <form onSubmit={handleSubmit} className="mt-7 space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            required
            placeholder="Name"
            aria-label="Name"
            className="w-full border-b border-[#BFDBFE] dark:border-slate-700 bg-transparent pb-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            aria-label="Email"
            className="w-full border-b border-[#BFDBFE] dark:border-slate-700 bg-transparent pb-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <input
            type="text"
            name="organization"
            placeholder="Organization"
            aria-label="Organization"
            className="w-full border-b border-[#BFDBFE] dark:border-slate-700 bg-transparent pb-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            aria-label="Phone number"
            className="w-full border-b border-[#BFDBFE] dark:border-slate-700 bg-transparent pb-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div>
          <textarea
            name="comment"
            rows={3}
            required
            placeholder="Comment"
            aria-label="Comment"
            className="w-full resize-none border-b border-[#BFDBFE] dark:border-slate-700 bg-transparent pb-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-[#475569] dark:placeholder:text-slate-400 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2.5 text-xs text-[#475569] dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            required
            className="h-3.5 w-3.5 accent-[#1E3A8A] dark:accent-[#3B82F6]"
          />
          <span>I Agree with the Privacy Policy</span>
        </label>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-[30px] bg-[#1E3A8A] dark:bg-[#3B82F6] px-8 py-2.5 text-xs sm:text-[13px] font-medium text-white shadow-sm transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] cursor-pointer"
          >
            Get In Touch
          </button>
          {submitted && (
            <span className="text-xs font-medium text-[#1E3A8A] dark:text-[#60A5FA]">
              Thank you! Your message has been sent.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
