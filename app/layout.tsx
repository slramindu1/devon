import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEVON — Handcrafted Buddha & Spiritual Statues",
  description:
    "Discover handcrafted meditation statues, brass pooja accessories, and spiritual sculptures at DEVON.",
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('devon-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F6FAFE] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC] font-sans transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
