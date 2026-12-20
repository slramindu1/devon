import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    role: "Interior Designer",
    quote:
      "The marble Buddha statue arrived securely packed and looks breathtaking in my client's meditation room.",
    image: "/images/testimonial-1.jpg",
  },
  {
    name: "David Miller",
    role: "Yoga Instructor",
    quote:
      "Exceptional craftsmanship on the brass singing bowls and incense holders. Truly authentic quality.",
    image: "/images/testimonial-2.jpg",
  },
  {
    name: "Priya Nair",
    role: "Collector",
    quote:
      "Every detail on the Natraj bronze idol is crisp and radiant. Easily my favorite spiritual decor store.",
    image: "/images/testimonial-3.jpg",
  },
  {
    name: "Elena Rostova",
    role: "Wellness Coach",
    quote:
      "Fast delivery and warm customer service. The rudraksha beads and brass diya elevated our daily practice.",
    image: "/images/testimonial-4.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full bg-[#F6FAFE] dark:bg-[#111827] py-16 md:py-22">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="text-center mb-12">
          <span className="block font-script text-2xl sm:text-[30px] leading-none text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0F172A] dark:text-white">
            Happy Clients Thoughts
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="flex flex-col items-center rounded-xl border border-[#BFDBFE] dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 text-center shadow-xs"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#BFDBFE] dark:border-slate-700">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div
                className="mt-3.5 flex items-center gap-1 text-[#3B82F6] text-xs"
                aria-label="5 out of 5 stars"
              >
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>

              <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>

              <h3 className="mt-4 font-display text-base font-medium text-[#0F172A] dark:text-white">
                {item.name}
              </h3>
              <span className="text-[11px] text-[#475569] dark:text-slate-400">{item.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
