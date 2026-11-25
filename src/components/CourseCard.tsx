"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Heart, PlayCircle, Users } from "lucide-react";
import { CourseArt } from "./Art";
import { Pill, ProgressBar, Stars } from "./ui";
import { courseMinutes, formatDuration, getCategory, getInstructor, allLessons, type Course } from "@/lib/data";
import { useProgress, useStore } from "@/lib/store";
import { useRouter } from "next/navigation";

const audienceStyle = {
  kids: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  school: "bg-brand-100 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300",
  university: "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300",
};
const audienceLabel = { kids: "Kids", school: "Teens", university: "Uni & Pro" };

export function AudiencePill({ a }: { a: Course["audience"] }) {
  return <Pill className={audienceStyle[a]}>{audienceLabel[a]}</Pill>;
}

export default function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const ins = getInstructor(course.instructorId);
  const cat = getCategory(course.category);
  const { user, data, toggleWishlist, toast } = useStore();
  const { enrolled, pct } = useProgress(course.slug);
  const wished = data?.wishlist.includes(course.slug);
  const router = useRouter();

  const onWish = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast("info", "Log in to save courses", "Your wishlist is saved to your account.");
      router.push(`/login?next=/courses`);
      return;
    }
    toggleWishlist(course.slug);
    toast(wished ? "info" : "success", wished ? "Removed from wishlist" : "Added to wishlist 💚", course.title);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group card relative flex flex-col overflow-hidden shadow-sm transition-shadow hover:shadow-2xl hover:shadow-brand-900/10"
    >
      <Link href={`/courses/${course.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={course.title}>
        <CourseArt category={course.category} seed={course.slug} className="h-full w-full transition duration-700 group-hover:scale-110" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {course.price === 0 ? <Pill className="bg-white text-brand-700 shadow">Free</Pill> : <Pill className="bg-gold-500 text-brand-950 shadow">Paid</Pill>}
          {course.bestseller && <Pill className="bg-brand-950/80 text-gold-400 backdrop-blur">★ Bestseller</Pill>}
        </div>
        <span className="absolute inset-0 grid place-items-center bg-brand-950/0 opacity-0 transition group-hover:bg-brand-950/25 group-hover:opacity-100">
          <PlayCircle size={52} className="text-white drop-shadow-lg transition group-hover:scale-110" />
        </span>
      </Link>
      <button
        onClick={onWish}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={!!wished}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow transition hover:scale-110 active:scale-90"
      >
        <Heart size={17} className={wished ? "fill-rose-500 text-rose-500" : "text-slate-600"} />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold" style={{ color: cat.color }}>{cat.emoji} {cat.name}</span>
          <span className="text-line">•</span>
          <AudiencePill a={course.audience} />
        </div>
        <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-ink">
          <Link href={`/courses/${course.slug}`} className="hover:text-brand-600">{course.title}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted">by {ins.name}</p>
        <div className="mt-2 flex items-center gap-1.5 text-sm">
          <span className="font-bold text-gold-600">{course.rating.toFixed(1)}</span>
          <Stars value={course.rating} size={13} />
          <span className="text-xs text-muted">({course.reviewsCount.toLocaleString()})</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><Clock size={13} /> {formatDuration(courseMinutes(course))}</span>
          <span className="inline-flex items-center gap-1"><PlayCircle size={13} /> {allLessons(course).length} lessons</span>
          <span className="inline-flex items-center gap-1"><Users size={13} /> {(course.students / 1000).toFixed(1)}k</span>
        </div>
        <div className="mt-auto pt-4">
          {enrolled ? (
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-semibold"><span className="text-brand-700 dark:text-brand-400">Your progress</span><span>{pct}%</span></div>
              <ProgressBar value={pct} />
            </div>
          ) : (
            <div className="flex items-center justify-between border-t border-line pt-4">
              <p className="flex items-baseline gap-2">
                <span className={`font-display text-2xl font-semibold ${course.price === 0 ? "text-brand-600" : "text-ink"}`}>{course.price === 0 ? "Free" : `$${course.price}`}</span>
                {course.oldPrice && <span className="text-sm text-muted line-through">${course.oldPrice}</span>}
              </p>
              <span className="rounded-full bg-surface-3 px-2.5 py-1 text-[11px] font-semibold text-ink-soft">{course.level}</span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
