"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, PlayCircle, Sparkles, Star, Trophy, Zap } from "lucide-react";
import { CourseArt, Mascot, Avatar } from "../Art";
import { btn } from "../ui";
import { instructors } from "@/lib/data";
import { useStore } from "@/lib/store";

const floatChip = "absolute card flex items-center gap-2.5 px-3.5 py-2.5 shadow-xl shadow-brand-900/10";

export default function Hero() {
  const { state, user } = useStore();
  const words = state.site.heroHeadline.split(" ");
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-blob bg-brand-200/60 blur-3xl dark:bg-brand-700/30" />
      <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 animate-blob bg-gold-200/70 blur-3xl [animation-delay:-5s] dark:bg-gold-500/15" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-24">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-100/70 px-4 py-1.5 text-xs font-bold text-gold-700 dark:border-gold-500/30 dark:bg-gold-500/10 dark:text-gold-400">
            <Sparkles size={14} className="animate-wiggle" /> Learn Today. Lead Tomorrow.
          </motion.span>
          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.1rem]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className={`mr-[0.25em] inline-block ${i >= words.length - 2 ? "text-gradient" : ""}`}
                initial={{ opacity: 0, y: 40, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 220, damping: 18 }}
              >
                {w}
              </motion.span>
            ))}
            <motion.span className="inline-block origin-bottom" animate={{ rotate: [0, 14, -8, 14, 0] }} transition={{ delay: 1, duration: 1.6, repeat: Infinity, repeatDelay: 3 }} aria-hidden="true">
              🚀
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Playful lessons for curious kids, exam-smart courses for teens and career-ready programs for university learners. Earn XP, unlock badges and learn from world-class instructors.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/courses" className={btn.primary + " group !px-7 !py-3.5 !text-base"}>
              Explore Courses <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
            <Link href={user ? "/dashboard" : "/register"} className={btn.ghost + " !px-7 !py-3.5 !text-base"}>
              <PlayCircle size={18} className="text-brand-600" /> {user ? "Go to dashboard" : "Get Started Free"}
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="mt-10 flex flex-wrap items-center gap-5">
            <div className="flex -space-x-3">
              {instructors.slice(0, 5).map((p) => (
                <Avatar key={p.id} person={p} size={42} className="ring-4 ring-bg" />
              ))}
            </div>
            <div>
              <p className="flex items-center gap-1 text-sm font-bold text-ink">
                <Star size={15} className="fill-gold-500 text-gold-500" /> 4.9/5 from 38,000+ reviews
              </p>
              <p className="text-sm text-muted">Trusted by 250k learners aged 5 to 65</p>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square"
          >
            <div className="absolute inset-6 animate-blob bg-gradient-to-br from-brand-400 via-brand-600 to-brand-800 shadow-2xl shadow-brand-700/30" />
            <div className="absolute inset-16 animate-spin-slow rounded-full border-2 border-dashed border-white/40" />
            <motion.div className="absolute left-[14%] top-[18%] w-[62%] overflow-hidden rounded-3xl border-4 border-white shadow-2xl" animate={{ rotate: [-3, 2, -3], y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              <CourseArt category="artificial-intelligence" seed="hero-ai" className="block aspect-[16/10] w-full" />
              <div className="bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-cyan-700">Artificial Intelligence</p>
                <p className="font-display text-sm font-semibold text-slate-900">AI Explorers: How Robots Think</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-500" initial={{ width: "0%" }} animate={{ width: "72%" }} transition={{ delay: 1, duration: 1.6 }} />
                </div>
              </div>
            </motion.div>
            <Mascot className="absolute -bottom-2 right-[2%] h-40 w-40 drop-shadow-2xl sm:h-48 sm:w-48" mood="wave" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className={`${floatChip} -left-2 top-[8%] animate-float sm:-left-8`}>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gold-100 text-gold-700"><Trophy size={20} /></span>
            <div>
              <p className="text-xs text-muted">Badge unlocked</p>
              <p className="text-sm font-bold text-ink">Quiz Whiz 🧠</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }} className={`${floatChip} -right-1 top-[4%] animate-float-slow sm:-right-6`}>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Zap size={20} /></span>
            <div>
              <p className="text-xs text-muted">Today</p>
              <p className="text-sm font-bold text-ink">+120 XP 🔥 6-day streak</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className={`${floatChip} bottom-[10%] -left-2 animate-float [animation-delay:-2s] sm:-left-10`}>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-100 text-indigo-700"><Award size={20} /></span>
            <div>
              <p className="text-xs text-muted">Certificates earned</p>
              <p className="text-sm font-bold text-ink">180,000+</p>
            </div>
          </motion.div>
          {["ب", "</>", "A+", "∑"].map((t, i) => (
            <motion.span
              key={t}
              className="absolute hidden h-11 w-11 place-items-center rounded-2xl bg-surface font-display text-lg font-bold text-brand-700 shadow-lg sm:grid dark:text-brand-400"
              style={{ left: `${[46, 88, 4, 70][i]}%`, top: `${[3, 52, 52, 90][i]}%` }}
              animate={{ y: [0, -12, 0], rotate: [0, i % 2 ? 10 : -10, 0] }}
              transition={{ duration: 3 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
