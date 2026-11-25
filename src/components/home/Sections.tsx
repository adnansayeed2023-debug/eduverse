"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Brain, Check, ChevronDown, Clock, Gamepad2, HeartHandshake, Mail, MessageCircle, Quote, ShieldCheck, Smartphone, Sparkles, Star, Trophy, Users,
} from "lucide-react";
import CourseCard from "../CourseCard";
import { Avatar } from "../Art";
import { btn, Counter, Reveal, SectionHeading, Stars, input } from "../ui";
import { audiences, categories, courses, faqs, instructors, plans, testimonials, quizzes, type Audience } from "@/lib/data";
import { useStore } from "@/lib/store";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export function TopicMarquee() {
  const items = ["💻 Web Development", "🤖 Artificial Intelligence", "🎨 Graphic Design", "📣 Digital Marketing", "📊 Business", "✍️ Arabic Language", "🌙 Islamic Studies", "🧮 Problem Solving", "🎮 Game Making", "🗣️ Public Speaking"];
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-brand-700 bg-brand-600 py-4 text-white shadow-xl">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl font-medium">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span className="text-gold-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function LearningWorlds() {
  return (
    <section className={`${wrap} py-24`}>
      <SectionHeading eyebrow="Made for every age" title={<>Choose your <span className="text-gradient">learning world</span></>} sub="From first letters to first job. Every course is crafted for the age, pace and goals of the learner." />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {audiences.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.12}>
            <Link href={`/courses?age=${a.id}`} className="group relative block h-full overflow-hidden rounded-[2rem] p-8 text-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl" style={{ background: `linear-gradient(145deg, ${a.color}, ${i === 0 ? "#b45309" : i === 1 ? "#065f46" : "#312e81"})` }}>
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 transition group-hover:scale-150" />
              <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-white/10" />
              <motion.span className="relative block text-6xl" animate={{ y: [0, -10, 0], rotate: [0, -8, 8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }} aria-hidden="true">
                {a.emoji}
              </motion.span>
              <p className="relative mt-6 text-sm font-bold uppercase tracking-wider text-white/80">{a.ages}</p>
              <h3 className="relative mt-1 font-display text-3xl font-semibold">{a.name}</h3>
              <p className="relative mt-3 text-white/85">{a.tagline}</p>
              <p className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                {courses.filter((c) => c.audience === a.id).length} courses <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function FeaturedCourses() {
  const [tab, setTab] = useState<"all" | Audience>("all");
  const list = useMemo(() => (tab === "all" ? courses.filter((c) => c.bestseller).concat(courses.filter((c) => !c.bestseller)).slice(0, 8) : courses.filter((c) => c.audience === tab).slice(0, 8)), [tab]);
  const tabs: { id: "all" | Audience; label: string }[] = [
    { id: "all", label: "🔥 Trending" },
    { id: "kids", label: "🚀 Kids" },
    { id: "school", label: "🎒 Teens" },
    { id: "university", label: "🎓 University" },
  ];
  return (
    <section className="bg-surface-2 py-24">
      <div className={wrap}>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading center={false} eyebrow="Featured courses" title="Courses learners can't stop talking about" />
          <Link href="/courses" className={btn.ghost}>View all {courses.length} courses <ArrowRight size={16} /></Link>
        </div>
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter featured courses">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === t.id ? "text-white" : "bg-surface text-ink-soft hover:text-brand-600"}`}>
              {tab === t.id && <motion.span layoutId="feat-tab" className="absolute inset-0 rounded-full bg-brand-600 shadow-lg shadow-brand-600/30" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.div key={c.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <CourseCard course={c} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className={`${wrap} py-24`} id="categories">
      <SectionHeading eyebrow="Popular categories" title="Explore what sparks your curiosity" sub="Seven worlds of knowledge, each with courses for kids, teens and adults." />
      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.06}>
            <Link href={`/courses?category=${c.id}`} className="group card relative flex h-full flex-col overflow-hidden p-6 transition hover:-translate-y-1.5 hover:shadow-xl" style={{ ["--c" as string]: c.color }}>
              <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-[3]" style={{ background: c.accent }} />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl text-3xl transition group-hover:rotate-12 group-hover:scale-110" style={{ background: c.accent + "88" }}>{c.emoji}</span>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-ink">{c.name}</h3>
              <p className="relative mt-1 text-sm text-muted">{c.description}</p>
              <p className="relative mt-4 text-xs font-bold" style={{ color: c.color }}>{courses.filter((x) => x.category === c.id).length} courses →</p>
            </Link>
          </Reveal>
        ))}
        <Reveal delay={0.45}>
          <Link href="/courses" className="group flex h-full flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-gold-400 to-gold-600 p-6 text-brand-950 transition hover:-translate-y-1.5 hover:shadow-xl">
            <Sparkles size={32} className="animate-spin-slow" />
            <div>
              <h3 className="font-display text-lg font-semibold">Browse everything</h3>
              <p className="mt-1 text-sm opacity-80">Search, filter and find your next favourite course.</p>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function PlayZone() {
  const qs = useMemo(() => [quizzes["artificial-intelligence"][2], quizzes["arabic-language"][2], quizzes["web-development"][0]], []);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [xp, setXp] = useState(40);
  const { celebrate } = useStore();
  const q = qs[i % qs.length];
  const choose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) {
      setXp((x) => Math.min(100, x + 20));
      celebrate();
    }
  };
  const badges = ["🧠", "🔥", "🏆", "📚", "🧭", "🎓"];
  return (
    <section className="relative overflow-hidden bg-brand-950 py-24 text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 animate-blob bg-brand-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 animate-blob bg-gold-500/20 blur-3xl [animation-delay:-6s]" />
      <div className={`${wrap} relative grid items-center gap-14 lg:grid-cols-2`}>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400"><Gamepad2 size={14} /> Gamified learning</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">Learning that feels like <span className="text-gold-400">playing</span>.</h2>
          <p className="mt-4 max-w-lg text-lg text-brand-100/80">Every lesson earns XP. Streaks keep you coming back. Badges celebrate milestones. Kids stay motivated, teens stay focused, and adults finally finish what they start.</p>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {badges.map((b, k) => (
              <motion.div key={b} whileHover={{ scale: 1.15, rotate: 8 }} animate={{ y: [0, -6, 0] }} transition={{ y: { duration: 2.4, repeat: Infinity, delay: k * 0.25 } }} className="grid aspect-square place-items-center rounded-2xl bg-white/10 text-3xl backdrop-blur">
                {b}
              </motion.div>
            ))}
          </div>
          <ul className="mt-8 space-y-3 text-brand-100/90">
            {["XP and levels for every lesson and quiz", "Daily streaks with friendly reminders", "Certificates you can share with family and employers"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-brand-500"><Check size={14} /></span>{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Try a mini quiz ✨</p>
              <p className="flex items-center gap-1 text-sm font-bold text-gold-600"><Trophy size={16} /> {xp} / 100 XP</p>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-500" animate={{ width: `${xp}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
                <h3 className="mt-6 font-display text-2xl font-semibold">{q.q}</h3>
                <div className="mt-5 grid gap-3">
                  {q.options.map((o, idx) => {
                    const state = picked === null ? "idle" : idx === q.answer ? "right" : idx === picked ? "wrong" : "dim";
                    return (
                      <motion.button
                        key={o}
                        whileTap={{ scale: 0.97 }}
                        animate={state === "wrong" ? { x: [0, -8, 8, -6, 6, 0] } : state === "right" ? { scale: [1, 1.04, 1] } : {}}
                        onClick={() => choose(idx)}
                        className={`flex items-center justify-between rounded-2xl border-2 px-5 py-3.5 text-left font-semibold transition ${
                          state === "right" ? "border-brand-500 bg-brand-50 text-brand-800" : state === "wrong" ? "border-rose-400 bg-rose-50 text-rose-700" : state === "dim" ? "border-slate-100 text-slate-400" : "border-slate-200 hover:border-brand-400 hover:bg-brand-50"
                        }`}
                      >
                        {o}
                        {state === "right" && <BadgeCheck className="text-brand-600" size={20} />}
                      </motion.button>
                    );
                  })}
                </div>
                {picked !== null && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-600"><strong className={picked === q.answer ? "text-brand-700" : "text-rose-600"}>{picked === q.answer ? "Correct! +20 XP 🎉" : "Not quite!"}</strong> {q.explain}</p>
                    <button onClick={() => { setI(i + 1); setPicked(null); }} className={btn.small + " shrink-0"}>Next question <ArrowRight size={14} /></button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  const items = [
    { icon: <Gamepad2 />, title: "Playful & gamified", text: "XP, streaks, badges and confetti moments that make progress visible and fun." },
    { icon: <Users />, title: "Every age, one platform", text: "Age-matched paths for kids, teens and university learners, with parent and teacher views." },
    { icon: <BadgeCheck />, title: "Expert instructors", text: "Learn from engineers, researchers, scholars and creatives who love teaching." },
    { icon: <Brain />, title: "Interactive practice", text: "Quizzes, notes and hands-on projects in every course, not just videos." },
    { icon: <ShieldCheck />, title: "Safe for kids", text: "No ads, no public chat in kid courses, and content reviewed by educators." },
    { icon: <Smartphone />, title: "Learn anywhere", text: "Beautiful on phones, tablets and laptops, with progress synced everywhere." },
  ];
  return (
    <section className={`${wrap} py-24`}>
      <SectionHeading eyebrow="Why choose EDUVERSE" title={<>Everything you need to <span className="text-gradient">learn and grow</span></>} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.07}>
            <motion.div whileHover={{ y: -6 }} className="group card h-full p-7 transition hover:border-brand-300 hover:shadow-xl">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/30 transition group-hover:rotate-6 group-hover:scale-110">{it.icon}</span>
              <h3 className="mt-5 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-muted">{it.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  const stats = [
    { to: 250, suffix: "k+", label: "Active learners", emoji: "👩‍🎓" },
    { to: 1200, suffix: "+", label: "Video lessons", emoji: "🎬" },
    { to: 180, suffix: "k+", label: "Certificates earned", emoji: "📜" },
    { to: 98, suffix: "%", label: "Parent satisfaction", emoji: "💚" },
  ];
  return (
    <section className={`${wrap}`}>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-14 text-white shadow-2xl shadow-brand-800/30 sm:px-12">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <motion.div className="text-4xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} aria-hidden="true">{s.emoji}</motion.div>
              <p className="mt-3 font-display text-4xl font-semibold sm:text-5xl"><Counter to={s.to} suffix={s.suffix} /></p>
              <p className="mt-1 text-sm text-brand-100/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Instructors() {
  return (
    <section className={`${wrap} py-24`} id="instructors">
      <SectionHeading eyebrow="Meet the mentors" title="Learn from people who love to teach" sub="Industry experts, researchers and scholars, carefully selected for their teaching skill." />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {instructors.slice(0, 8).map((p, i) => (
          <Reveal key={p.id} delay={i * 0.07}>
            <motion.div whileHover={{ y: -8 }} className="group card relative h-full overflow-hidden p-6 text-center">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-brand-100 to-gold-100 dark:from-brand-900/60 dark:to-gold-500/10" />
              <div className="relative mx-auto w-fit rounded-full bg-surface p-1.5 shadow-lg transition group-hover:scale-105">
                <Avatar person={p} size={96} />
              </div>
              <h3 className="relative mt-4 font-display text-lg font-semibold">{p.name}</h3>
              <p className="relative text-sm text-brand-700 dark:text-brand-400">{p.title}</p>
              <p className="relative mt-3 line-clamp-3 text-sm text-muted">{p.bio}</p>
              <div className="relative mt-4 flex justify-center gap-4 border-t border-line pt-4 text-xs text-ink-soft">
                <span className="flex items-center gap-1"><Star size={13} className="fill-gold-500 text-gold-500" /> {p.rating}</span>
                <span className="flex items-center gap-1"><Users size={13} /> {(p.students / 1000).toFixed(1)}k</span>
                <span className="flex items-center gap-1"><Clock size={13} /> {p.courses} courses</span>
              </div>
            </motion.div>
          </Reveal>
        ))}
        <Reveal delay={0.5}>
          <Link href="/register?role=instructor" className="group flex h-full flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-brand-300 p-6 text-center transition hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-3xl transition group-hover:scale-110 dark:bg-brand-900">🧑‍🏫</span>
            <h3 className="mt-4 font-display text-lg font-semibold">Become an instructor</h3>
            <p className="mt-1 text-sm text-muted">Share your knowledge with learners worldwide.</p>
            <span className="mt-4 text-sm font-bold text-brand-600">Apply now →</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const row = [...testimonials, ...testimonials];
  return (
    <section className="overflow-hidden bg-surface-2 py-24">
      <SectionHeading eyebrow="Loved by learners" title="Stories from our community" sub="Kids, parents, students and teachers share what EDUVERSE changed for them." />
      <div className="group relative mt-14 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 [animation-duration:60s] group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <figure key={i} className="card w-[320px] shrink-0 p-7 sm:w-[380px]">
              <Quote className="text-gold-500" size={30} />
              <blockquote className="mt-4 text-ink-soft">“{t.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 font-display font-semibold text-white">{t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span>
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-xs text-muted">{t.role}</span>
                </span>
                <Stars value={t.rating} size={12} className="ml-auto" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const { user, toast } = useStore();
  return (
    <section className={`${wrap} py-24`} id="pricing">
      <SectionHeading eyebrow="Membership plans" title="Simple plans for every learner" sub="Start free. Upgrade when you're ready. Cancel anytime." />
      <div className="mt-8 flex items-center justify-center gap-3 text-sm font-semibold">
        <span className={yearly ? "text-muted" : "text-ink"}>Monthly</span>
        <button role="switch" aria-checked={yearly} aria-label="Toggle yearly billing" onClick={() => setYearly(!yearly)} className={`relative h-8 w-14 rounded-full transition ${yearly ? "bg-brand-600" : "bg-line"}`}>
          <motion.span layout className="absolute top-1 h-6 w-6 rounded-full bg-white shadow" style={{ left: yearly ? 28 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
        </button>
        <span className={yearly ? "text-ink" : "text-muted"}>Yearly <span className="ml-1 rounded-full bg-gold-100 px-2 py-0.5 text-xs text-gold-700">Save 25%</span></span>
      </div>
      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((p, i) => {
          const price = yearly ? Math.round(p.price * 12 * 0.75) : p.price;
          return (
            <Reveal key={p.id} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} className={`relative flex h-full flex-col rounded-[2rem] p-8 ${p.highlight ? "bg-gradient-to-b from-brand-700 to-brand-900 text-white shadow-2xl shadow-brand-800/30 lg:scale-105" : "card"}`}>
                {p.highlight && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold text-brand-950 shadow-lg">⭐ Most popular</span>}
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className={`mt-1 text-sm ${p.highlight ? "text-brand-100/80" : "text-muted"}`}>{p.tagline}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <AnimatePresence mode="wait">
                    <motion.span key={price} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="font-display text-5xl font-semibold">${price}</motion.span>
                  </AnimatePresence>
                  <span className={p.highlight ? "text-brand-100/80" : "text-muted"}>/{p.price === 0 ? p.period : yearly ? "year" : "month"}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.highlight ? "bg-gold-500 text-brand-950" : "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300"}`}><Check size={12} /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    p.price === 0
                      ? (window.location.href = user ? "/courses?price=free" : "/register")
                      : toast("info", "Demo plan selected", "Memberships are not sold in this portfolio demo. No payment is taken.")
                  }
                  className={`mt-8 ${p.highlight ? btn.gold : btn.ghost} w-full`}
                >
                  {p.cta}
                </button>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-muted">Portfolio demo: plan buttons never charge money.</p>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={`${wrap} grid gap-12 py-12 lg:grid-cols-[1fr_1.4fr]`} id="faq">
      <div>
        <SectionHeading center={false} eyebrow="FAQ" title="Questions? We've got answers." sub="Can't find what you need? Our friendly team replies within a day." />
        <Reveal delay={0.2}>
          <a href="mailto:hello@eduverse.demo" className={btn.ghost + " mt-6"}><MessageCircle size={16} /> Contact support</a>
        </Reveal>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.05}>
            <div className={`card overflow-hidden transition ${open === i ? "border-brand-300 shadow-lg" : ""}`}>
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-medium" aria-expanded={open === i}>
                {f.q}
                <motion.span animate={{ rotate: open === i ? 180 : 0 }} className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${open === i ? "bg-brand-600 text-white" : "bg-surface-3"}`}><ChevronDown size={18} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <p className="px-5 pb-5 text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const { toast, celebrate } = useStore();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setErr("Please enter a valid email address.");
      toast("error", "Invalid email", "Check the address and try again.");
      return;
    }
    setErr("");
    setDone(true);
    celebrate();
    toast("success", "You're subscribed! 💌", "Weekly learning tips are on their way (demo).");
  };
  return (
    <section className={`${wrap} pt-16`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-gold-100 via-white to-brand-50 p-8 shadow-xl sm:p-14 dark:from-gold-500/10 dark:via-surface dark:to-brand-900/40">
          <motion.span className="absolute right-8 top-6 text-5xl" animate={{ y: [0, -14, 0], rotate: [0, 10, 0] }} transition={{ duration: 3, repeat: Infinity }} aria-hidden="true">✉️</motion.span>
          <motion.span className="absolute bottom-6 right-1/3 hidden text-4xl sm:block" animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} aria-hidden="true">📚</motion.span>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Get a weekly dose of learning joy</h2>
            <p className="mt-3 text-muted">Study tips, new courses and fun challenges for the whole family. No spam, unsubscribe anytime.</p>
            {done ? (
              <motion.p initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white">
                <HeartHandshake size={18} /> Thanks! Check your inbox soon.
              </motion.p>
            ) : (
              <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">Email address</span>
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={input + " !rounded-full !py-3.5 pl-11"} aria-invalid={!!err} aria-describedby="nl-err" />
                </label>
                <button className={btn.primary + " !py-3.5"}>Subscribe <ArrowRight size={16} /></button>
              </form>
            )}
            {err && <p id="nl-err" className="mt-2 text-sm text-rose-600">{err}</p>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
