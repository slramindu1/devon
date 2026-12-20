import Image from "next/image";
import Link from "next/link";

const BLOG_POSTS = [
  {
    id: "sacred-spaces",
    date: "May 29, 2026",
    title: "Creating A Peaceful Meditation Corner At Home",
    excerpt:
      "Simple ways to arrange Buddha statues, soft lighting, and natural incense for daily calm.",
    image: "/images/b1.jpg",
    alt: "Serene temple pagoda landscape",
  },
  {
    id: "brass-care",
    date: "June 12, 2026",
    title: "The Symbolism Behind Traditional Brass Lamps",
    excerpt:
      "Explore the spiritual meaning of Kuthu Vilakku and hand-cast brass ritual vessels.",
    image: "/images/b2.jpg",
    alt: "Traditional brass ritual lamps",
  },
  {
    id: "rudraksha-guide",
    date: "July 04, 2026",
    title: "Choosing Authentic Rudraksha Prayer Beads",
    excerpt:
      "A beginner's guide to selecting, wearing, and caring for natural meditation malas.",
    image: "/images/b3.jpg",
    alt: "Natural rudraksha prayer beads",
  },
];

export default function BlogSection() {
  return (
    <section
      id="pages"
      className="relative w-full overflow-hidden bg-white dark:bg-[#0B1120] py-20 md:py-28"
    >
      {/* Subtle blue floral motif on right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -right-14 top-10 h-64 w-64 text-[#3B82F6]/10"
        fill="currentColor"
      >
        <path d="M110 20c18 32 18 68 0 100-18-32-18-68 0-100zm-46 28c30 22 44 54 40 90-32-14-54-46-40-90zm92 0c14 44-8 76-40 90-4-36 10-68 40-90zm-114 54c38 4 64 26 70 62-36 4-62-18-70-62zm136 0c-8 44-34 66-70 62 6-36 32-58 70-62z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1520px] px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-12 md:mb-16">
          <span className="block font-script text-3xl sm:text-4xl lg:text-[38px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1.5">
            Latest News
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#0F172A] dark:text-white">
            Recent Updations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col border border-[#BFDBFE] dark:border-slate-800 bg-[#F6FAFE] dark:bg-[#111827] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="p-7 sm:p-8 pb-6">
                <span className="text-xs uppercase tracking-wider text-[#3B82F6] dark:text-[#60A5FA] font-medium">
                  {post.date}
                </span>
                <h3 className="mt-2.5 font-display text-2xl lg:text-[26px] font-normal leading-snug text-[#0F172A] dark:text-white transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300">
                  {post.excerpt}
                </p>
                <Link
                  href="#blog"
                  className="mt-5 inline-block text-sm font-medium text-[#1E3A8A] dark:text-[#60A5FA] underline underline-offset-4 transition-colors hover:text-[#1D4ED8]"
                >
                  Read More
                </Link>
              </div>

              <div className="relative mt-auto aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
