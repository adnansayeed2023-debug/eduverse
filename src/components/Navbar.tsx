"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, GraduationCap, LayoutDashboard, LogOut, Menu, Moon, Search, Shield, Sun, X, Flame, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Art";
import { btn } from "./ui";
import { levelFromXp, useStore, type Role } from "@/lib/store";

const links = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/courses?age=kids", label: "Kids Zone" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#instructors", label: "Instructors" },
];

export const dashFor = (role: Role) => (role === "admin" ? "/admin" : role === "instructor" ? "/instructor" : "/dashboard");

function timeAgo(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}
export { timeAgo };

export default function Navbar() {
  const { user, data, state, toggleTheme, logout, markNotificationsRead, toast, ready } = useStore();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<"none" | "bell" | "user">("none");
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setMenu("none");
  }, [pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setMenu("none");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const unread = data?.notifications.filter((n) => !n.read).length ?? 0;
  const search = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/courses${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : href === "/courses" ? pathname.startsWith("/courses") : false);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-line bg-bg/85 shadow-sm backdrop-blur-xl" : "bg-bg/60 backdrop-blur"}`}>
      <div ref={wrap} className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="EDUVERSE home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-brand-600 ${isActive(l.href) ? "text-brand-700 dark:text-brand-400" : "text-ink-soft"}`}>
              {l.label}
              {isActive(l.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold-500" />}
            </Link>
          ))}
        </nav>

        <form onSubmit={search} className="ml-auto hidden max-w-xs flex-1 md:block" role="search">
          <label className="relative block">
            <span className="sr-only">Search courses</span>
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="w-full rounded-full border border-line bg-surface-2 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:bg-surface focus:ring-4 focus:ring-brand-500/15" />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-1.5 md:ml-2">
          <button onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition hover:bg-surface-3 hover:text-brand-600" aria-label={state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            <motion.span key={state.theme} initial={{ rotate: -90, scale: 0.5, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }}>
              {state.theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </motion.span>
          </button>

          {ready && user && data && (
            <>
              <span className="hidden items-center gap-1 rounded-full bg-gold-100 px-3 py-1.5 text-xs font-bold text-gold-700 sm:inline-flex dark:bg-gold-500/15 dark:text-gold-400" title="Daily streak">
                <Flame size={14} className="animate-wiggle" /> {data.streak}
              </span>
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenu(menu === "bell" ? "none" : "bell");
                  }}
                  className="relative grid h-10 w-10 place-items-center rounded-full text-ink-soft transition hover:bg-surface-3 hover:text-brand-600"
                  aria-label={`Notifications, ${unread} unread`}
                  aria-expanded={menu === "bell"}
                >
                  <Bell size={19} className={unread ? "animate-wiggle" : ""} />
                  {unread > 0 && <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{unread}</span>}
                </button>
                <AnimatePresence>
                  {menu === "bell" && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} className="card absolute right-0 mt-2 w-[min(22rem,calc(100vw-2rem))] p-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-between px-3 py-2">
                        <p className="font-display text-lg font-semibold">Notifications</p>
                        <button
                          className="text-xs font-semibold text-brand-600 hover:underline"
                          onClick={() => {
                            markNotificationsRead();
                            toast("success", "All caught up!", "Notifications marked as read.");
                          }}
                        >
                          Mark all read
                        </button>
                      </div>
                      <ul className="max-h-80 overflow-y-auto">
                        {data.notifications.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No notifications yet.</li>}
                        {data.notifications.map((n) => (
                          <li key={n.id} className={`rounded-2xl px-3 py-3 ${n.read ? "" : "bg-brand-50 dark:bg-brand-900/30"}`}>
                            <p className="text-sm font-semibold text-ink">{n.title}</p>
                            <p className="text-xs text-muted">{n.body}</p>
                            <p className="mt-1 text-[11px] text-muted">{timeAgo(n.at)}</p>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenu(menu === "user" ? "none" : "user");
                  }}
                  className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-2.5 transition hover:border-brand-400"
                  aria-label="Account menu"
                  aria-expanded={menu === "user"}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-lg dark:bg-brand-900">{user.avatar ?? "🙂"}</span>
                  <ChevronDown size={14} className="text-muted" />
                </button>
                <AnimatePresence>
                  {menu === "user" && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} className="card absolute right-0 mt-2 w-64 p-2 shadow-2xl">
                      <div className="px-3 py-3">
                        <p className="font-semibold text-ink">{user.name}</p>
                        <p className="truncate text-xs text-muted">{user.email}</p>
                        <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-gold-100 px-2 py-0.5 text-[11px] font-bold text-gold-700 dark:bg-gold-500/15 dark:text-gold-400">
                          <Sparkles size={12} /> Level {levelFromXp(data.xp)} · {data.xp} XP
                        </p>
                      </div>
                      <MenuLink href="/dashboard" icon={<LayoutDashboard size={16} />}>Student dashboard</MenuLink>
                      {(user.role === "instructor" || user.role === "admin") && <MenuLink href="/instructor" icon={<GraduationCap size={16} />}>Instructor studio</MenuLink>}
                      {user.role === "admin" && <MenuLink href="/admin" icon={<Shield size={16} />}>Admin panel</MenuLink>}
                      <button
                        onClick={() => {
                          logout();
                          toast("info", "Signed out", "See you soon!");
                          router.push("/");
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-rose-600 transition hover:bg-rose-50 dark:hover:bg-rose-500/10"
                      >
                        <LogOut size={16} /> Log out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
          {ready && !user && (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:text-brand-600">Log in</Link>
              <Link href="/register" className={btn.primary + " !px-5 !py-2.5"}>Get Started</Link>
            </div>
          )}
          <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden" aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-brand-950/50 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="Close menu" />
            <motion.nav initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col gap-1 bg-bg p-6 shadow-2xl" aria-label="Mobile">
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-surface-3" aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={search} className="mb-3" role="search">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" aria-label="Search courses" className="w-full rounded-full border border-line bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand-500" />
              </form>
              {links.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-display text-xl font-medium text-ink hover:bg-surface-3">{l.label}</Link>
                </motion.div>
              ))}
              <div className="mt-auto grid gap-2">
                {user ? (
                  <>
                    <Link href={dashFor(user.role)} onClick={() => setOpen(false)} className={btn.primary}>My dashboard</Link>
                    <button onClick={() => { logout(); setOpen(false); router.push("/"); }} className={btn.ghost}>Log out</button>
                  </>
                ) : (
                  <>
                    <Link href="/register" onClick={() => setOpen(false)} className={btn.primary}>Get Started</Link>
                    <Link href="/login" onClick={() => setOpen(false)} className={btn.ghost}>Log in</Link>
                  </>
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink-soft transition hover:bg-surface-3 hover:text-brand-700 dark:hover:text-brand-400">
      {icon} {children}
    </Link>
  );
}
