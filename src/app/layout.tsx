import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toaster";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-fredoka", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://eduverse.example.com"),
  title: {
    default: "EDUVERSE | Learn Today. Lead Tomorrow.",
    template: "%s | EDUVERSE",
  },
  description:
    "EDUVERSE is a playful, premium online learning platform for kids, school students and university learners. Courses in web development, AI, design, marketing, business, Arabic and Islamic studies.",
  keywords: ["online learning", "LMS", "courses for kids", "edtech", "web development course", "AI course", "Arabic for kids", "Islamic studies"],
  openGraph: {
    title: "EDUVERSE: Learn Today. Lead Tomorrow.",
    description: "Gamified online courses for kids, teens and university learners.",
    type: "website",
    siteName: "EDUVERSE",
  },
  twitter: { card: "summary_large_image", title: "EDUVERSE", description: "Learn Today. Lead Tomorrow." },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#071411" },
  ],
};

const themeScript = `try{var s=JSON.parse(localStorage.getItem('eduverse-state-v1')||'null');var t=s&&s.theme;if(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
