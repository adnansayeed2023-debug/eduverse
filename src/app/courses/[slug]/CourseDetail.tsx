"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Award, BookOpen, Check, ChevronDown, ChevronRight, Clock, FileText, Globe, Heart, Infinity as InfinityIcon, ListChecks, Lock, PlayCircle, Share2, Smartphone, Star, Users,
} from "lucide-react";
import { Avatar, CourseArt } from "@/components/Art";
import CourseCard, { AudiencePill } from "@/components/CourseCard";
import EnrollButton from "@/components/EnrollButton";
import { btn, input, Modal, Reveal, Stars } from "@/components/ui";
import { allLessons, courseMinutes, courses, formatDuration, getCategory, getCourse, getInstructor } from "@/lib/data";
import { useProgress, useStore } from "@/lib/store";
import { useRouter } from "next/navigation";

export default function CourseDetail({ slug }: { slug: string }) {
  const course = getCourse(slug)!;
  const ins = getInstructor(course.instructorId);
  const cat = getCategory(course.category);
  const lessons = allLessons(course);
  const { user, data, toggleWishlist, toast, state, addReview, celebrate } = useStore();
  const { enrolled, pct } = useProgress(slug);
  const [openMods, setOpenMods] = useState<string[]>([course.modules[0].id]);
  const [preview, setPreview] = useState(false);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();
  const wished = data?.wishlist.includes(slug);

  const reviews = [...(state.reviews[slug] ?? []), ...course.reviews];
  const related = useMemo(() => courses.filter((c) => c.slug !== slug && (c.category === course.category || c.audience === course.audience)).slice(0, 4), [slug, course]);
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, pct: s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1 }));

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("success", "Link copied!", "Share it with a friend or classmate.");
    } catch {
      toast("error", "Couldn't copy link", "Copy it from the address bar instead.");
    }
  };
  const wish = () => {
    if (!user) {
      router.push(`/login?next=/courses/${slug}`);
      return;
    }
    toggleWishlist(slug);
    toast(wished ? "info" : "success", wished ? "Removed from wishlist" : "Saved to wishlist 💚");
  };
  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setErr("Please write at least 10 characters.");
      return;
    }
    addReview(slug, rating, text.trim());
    setText("");
    setErr("");
    celebrate();
    toast("xp", "Thanks for your review! +15 XP");
  };

  return (
    <div>
      <section className="relative bg-brand-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-dots absolute inset-0 opacity-15" />
          <div className="absolute -left-20 top-0 h-80 w-80 animate-blob bg-brand-600/40 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-brand-200/80">
              <Link href="/courses" className="hover:text-white">Courses</Link>
              <ChevronRight size={14} />
              <Link href={`/courses?category=${cat.id}`} className="hover:text-white">{cat.name}</Link>
              <ChevronRight size={14} />
              <span className="text-white">{course.title}</span>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {course.bestseller && <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-brand-950">★ Bestseller</span>}
              <AudiencePill a={course.audience} />
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">Ages {course.ages}</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">{course.level}</span>
            </div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">{course.title}</motion.h1>
            <p className="mt-4 max-w-2xl text-lg text-brand-100/85">{course.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="flex items-center gap-1.5"><b className="text-gold-400">{course.rating.toFixed(1)}</b><Stars value={course.rating} /> <span className="text-brand-200/80">({course.reviewsCount.toLocaleString()} reviews)</span></span>
              <span className="flex items-center gap-1.5 text-brand-100/85"><Users size={16} /> {course.students.toLocaleString()} students</span>
              <span className="flex items-center gap-1.5 text-brand-100/85"><Globe size={16} /> {course.language}</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Avatar person={ins} size={48} className="ring-2 ring-white/30" />
              <div>
                <p className="text-xs text-brand-200/80">Created by</p>
                <a href="#instructor" className="font-semibold text-white hover:text-gold-400">{ins.name}</a>
              </div>
            </div>
          </div>

          <aside className="relative z-10 lg:-mb-[560px]">
            <div className="card overflow-hidden text-ink shadow-2xl">
              <button onClick={() => setPreview(true)} className="group relative block w-full" aria-label="Play course introduction video">
                <CourseArt category={course.category} seed={course.slug} className="block aspect-video w-full" />
                <span className="absolute inset-0 grid place-items-center bg-brand-950/30 transition group-hover:bg-brand-950/45">
                  <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-brand-700 shadow-2xl transition group-hover:scale-110">
                    <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
                    <PlayCircle size={34} className="relative" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">Preview this course</span>
              </button>
              <div className="p-6">
                <p className="flex items-baseline gap-3">
                  <span className={`font-display text-4xl font-semibold ${course.price === 0 ? "text-brand-600" : ""}`}>{course.price === 0 ? "Free" : `$${course.price}`}</span>
                  {course.oldPrice && <span className="text-lg text-muted line-through">${course.oldPrice}</span>}
                  {course.oldPrice && <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">{Math.round((1 - course.price / course.oldPrice) * 100)}% off</span>}
                </p>
                {enrolled && (
                  <div className="mt-4 rounded-2xl bg-brand-50 p-3 text-sm dark:bg-brand-900/30">
                    <p className="font-semibold text-brand-700 dark:text-brand-300">You're enrolled · {pct}% complete</p>
                  </div>
                )}
                <div className="mt-5 grid gap-2.5">
                  <EnrollButton course={course} full />
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={wish} className={btn.ghost + " !px-3"} aria-pressed={!!wished}>
                      <Heart size={16} className={wished ? "fill-rose-500 text-rose-500" : ""} /> {wished ? "Saved" : "Wishlist"}
                    </button>
                    <button onClick={share} className={btn.ghost + " !px-3"}><Share2 size={16} /> Share</button>
                  </div>
                </div>
                {course.price > 0 && <p className="mt-3 text-center text-xs text-muted">Demo checkout. No real payment is taken.</p>}
                <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
                  <li className="flex items-center gap-3"><Clock size={16} className="text-brand-600" /> {formatDuration(courseMinutes(course))} of content</li>
                  <li className="flex items-center gap-3"><BookOpen size={16} className="text-brand-600" /> {lessons.length} lessons in {course.modules.length} modules</li>
                  <li className="flex items-center gap-3"><ListChecks size={16} className="text-brand-600" /> Interactive quizzes & XP</li>
                  <li className="flex items-center gap-3"><FileText size={16} className="text-brand-600" /> Downloadable resources</li>
                  <li className="flex items-center gap-3"><Smartphone size={16} className="text-brand-600" /> Mobile & tablet friendly</li>
                  <li className="flex items-center gap-3"><InfinityIcon size={16} className="text-brand-600" /> Lifetime access</li>
                  <li className="flex items-center gap-3"><Award size={16} className="text-brand-600" /> Certificate of completion</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="space-y-12">
          <Reveal>
            <div className="card p-7">
              <h2 className="font-display text-2xl font-semibold">What you'll learn</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.objectives.map((o, i) => (
                  <motion.li key={o} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex gap-3 text-ink-soft">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300"><Check size={14} /></span>
                    {o}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">About this course</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{course.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.tags.map((t) => (
                <Link key={t} href={`/courses?q=${encodeURIComponent(t)}`} className="rounded-full bg-surface-3 px-3 py-1 text-xs font-semibold text-ink-soft hover:bg-brand-100 hover:text-brand-700">#{t}</Link>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold">Course curriculum</h2>
              <p className="text-sm text-muted">{course.modules.length} modules · {lessons.length} lessons · {formatDuration(courseMinutes(course))}</p>
            </div>
            <div className="mt-5 space-y-3">
              {course.modules.map((m, mi) => {
                const isOpen = openMods.includes(m.id);
                return (
                  <div key={m.id} className="card overflow-hidden">
                    <button onClick={() => setOpenMods(isOpen ? openMods.filter((x) => x !== m.id) : [...openMods, m.id])} className="flex w-full items-center gap-4 p-5 text-left" aria-expanded={isOpen}>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-600 font-display font-semibold text-white">{mi + 1}</span>
                      <span className="flex-1">
                        <span className="block font-semibold text-ink">{m.title}</span>
                        <span className="text-xs text-muted">{m.lessons.length} lessons · {formatDuration(m.lessons.reduce((a, l) => a + l.duration, 0))}</span>
                      </span>
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown size={20} className="text-muted" /></motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-line">
                          {m.lessons.map((l, li) => (
                            <li key={l.id} className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-surface-2">
                              {l.type === "quiz" ? <ListChecks size={16} className="text-gold-600" /> : l.type === "reading" ? <FileText size={16} className="text-sky-600" /> : <PlayCircle size={16} className="text-brand-600" />}
                              <span className="flex-1 text-ink-soft">{l.title}</span>
                              {mi === 0 && li === 0 ? (
                                <button onClick={() => setPreview(true)} className="text-xs font-semibold text-brand-600 hover:underline">Preview</button>
                              ) : !enrolled ? (
                                <Lock size={14} className="text-muted" />
                              ) : null}
                              <span className="w-12 text-right text-xs text-muted">{l.duration}m</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Requirements</h2>
            <ul className="mt-4 space-y-2">
              {course.requirements.map((r) => (
                <li key={r} className="flex items-center gap-3 text-ink-soft"><span className="h-2 w-2 rounded-full bg-gold-500" /> {r}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <div id="instructor" className="card scroll-mt-24 p-7">
              <h2 className="font-display text-2xl font-semibold">Your instructor</h2>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row">
                <Avatar person={ins} size={104} />
                <div>
                  <p className="font-display text-xl font-semibold">{ins.name}</p>
                  <p className="text-sm text-brand-700 dark:text-brand-400">{ins.title}</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1"><Star size={14} className="fill-gold-500 text-gold-500" /> {ins.rating} rating</span>
                    <span className="flex items-center gap-1"><Users size={14} /> {ins.students.toLocaleString()} students</span>
                    <span className="flex items-center gap-1"><BookOpen size={14} /> {ins.courses} courses</span>
                  </div>
                  <p className="mt-3 text-ink-soft">{ins.bio}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-2xl font-semibold">Student reviews</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-[180px_1fr]">
              <div className="card p-6 text-center">
                <p className="font-display text-5xl font-semibold text-gold-600">{course.rating.toFixed(1)}</p>
                <Stars value={course.rating} size={16} className="mt-2" />
                <p className="mt-1 text-xs text-muted">Course rating</p>
              </div>
              <div className="space-y-2">
                {dist.map((d) => (
                  <div key={d.s} className="flex items-center gap-3 text-sm">
                    <span className="w-6 text-muted">{d.s}★</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-3">
                      <motion.div className="h-full rounded-full bg-gold-500" initial={{ width: 0 }} whileInView={{ width: `${d.pct}%` }} viewport={{ once: true }} transition={{ duration: 1 }} />
                    </div>
                    <span className="w-10 text-right text-muted">{d.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {enrolled ? (
              <form onSubmit={submitReview} className="card mt-6 p-6">
                <p className="font-semibold">Rate this course</p>
                <div className="mt-2 flex gap-1" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <motion.button type="button" key={s} whileHover={{ scale: 1.25, rotate: -10 }} whileTap={{ scale: 0.9 }} onMouseEnter={() => setHover(s)} onClick={() => setRating(s)} aria-label={`${s} stars`}>
                      <Star size={28} className={(hover || rating) >= s ? "fill-gold-500 text-gold-500" : "text-line"} />
                    </motion.button>
                  ))}
                </div>
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="What did you enjoy? What could be better?" className={input + " mt-4"} aria-label="Your review" aria-invalid={!!err} />
                {err && <p className="mt-1 text-sm text-rose-600">{err}</p>}
                <button className={btn.primary + " mt-4"}>Post review</button>
              </form>
            ) : (
              <p className="mt-6 rounded-2xl bg-surface-2 p-4 text-sm text-muted">Enroll in this course to leave a review.</p>
            )}

            <ul className="mt-6 space-y-4">
              {reviews.map((r, i) => (
                <motion.li key={r.name + i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-sm font-bold text-white">{r.name[0]}</span>
                    <div className="flex-1">
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-xs text-muted">{new Date(r.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                    </div>
                    <Stars value={r.rating} />
                  </div>
                  <p className="mt-3 text-ink-soft">{r.text}</p>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <section className="bg-surface-2 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold">You might also like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
          </div>
        </div>
      </section>

      <Modal open={preview} onClose={() => setPreview(false)} label="Course preview">
        <div className="-m-6 sm:-m-8">
          <div className="relative overflow-hidden">
            <CourseArt category={course.category} seed={course.slug + "-preview"} className="block aspect-video w-full" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
              <p className="text-xs uppercase tracking-wider text-gold-400">Introduction video · placeholder</p>
              <p className="font-display text-lg font-semibold">{lessons[0].title}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/30">
                <motion.div className="h-full bg-gold-400" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 20, ease: "linear" }} />
              </div>
            </div>
          </div>
          <div className="p-6">
            <p className="text-sm text-muted">In the full course, this player streams HD lessons with captions and speed controls. This portfolio demo uses an animated placeholder.</p>
            <div className="mt-4 flex gap-2">
              <EnrollButton course={course} />
              <button onClick={() => setPreview(false)} className={btn.ghost}>Close</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
