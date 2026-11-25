import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Art";
import { categories } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-brand-100">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-blob bg-brand-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 animate-blob bg-gold-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <div className="[&_span]:!text-white">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-200/80">
            Learn Today. Lead Tomorrow. EDUVERSE is a playful, premium learning platform for curious kids, ambitious students and future-ready professionals.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-brand-200/80">
            <li className="flex items-center gap-2"><Mail size={15} /> hello@eduverse.demo</li>
            <li className="flex items-center gap-2"><Phone size={15} /> +1 (555) 012-3456</li>
            <li className="flex items-center gap-2"><MapPin size={15} /> Remote-first, learners in 120+ countries</li>
          </ul>
        </div>
        <FooterCol title="Learn" links={categories.slice(0, 5).map((c) => ({ href: `/courses?category=${c.id}`, label: c.name }))} />
        <FooterCol
          title="Platform"
          links={[
            { href: "/courses", label: "All courses" },
            { href: "/courses?age=kids", label: "Kids Zone" },
            { href: "/dashboard", label: "Student dashboard" },
            { href: "/instructor", label: "Teach on EDUVERSE" },
            { href: "/#pricing", label: "Pricing" },
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            { href: "/login", label: "Log in" },
            { href: "/register", label: "Create account" },
            { href: "/forgot-password", label: "Forgot password" },
            { href: "/#faq", label: "FAQ" },
            { href: "/admin", label: "Admin panel" },
          ]}
        />
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-brand-200/70 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} EDUVERSE. Portfolio demo: all names, data and payments are fictional.</p>
          <p className="flex gap-4">
            <Link href="/#faq" className="hover:text-white">Privacy</Link>
            <Link href="/#faq" className="hover:text-white">Terms</Link>
            <Link href="/#faq" className="hover:text-white">Accessibility</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-brand-200/80 transition hover:translate-x-1 hover:text-gold-400 inline-block">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
