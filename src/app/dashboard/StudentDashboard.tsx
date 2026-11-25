"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Award, BookOpen, CalendarClock, CheckCircle2, Clock, Flame, Heart, LayoutDashboard, Medal, PlayCircle, Settings, Sparkles, Trophy, Zap, Star, GraduationCap, ListChecks, Pencil, RotateCcw,
} from "lucide-react";
import AuthGate from "@/components/AuthGate";
import DashShell, { StatCard, useTab } from "@/components/DashShell";
import CourseCard from "@/components/CourseCard";
import { BarChart } from "@/components/Charts";
import { CourseArt, Mascot } from "@/components/Art";
import { btn, input, ProgressBar, ProgressRing } from "@/components/ui";
import { timeAgo } from "@/components/Navbar";
import { allLessons, courses, getCourse, getInstructor, formatDuration } from "@/lib/data";
import { computeBadges, levelFromXp, useStore } from "@/lib/store";

const tabs = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { id: "courses", label: "My courses", icon: <BookOpen size={18} /> },
  { id: "certificates", label: "Certificates", icon: <Award size={18} /> },
  { id: "achievements", label: "Achievements", icon: <Trophy size={18} /> },
  { id: "wishlist", label: "Wishlist", icon: <Heart size={18} /> },
  { id: "settings", label: "Profile & settings", icon: <Settings size={18} /> },
];

export default function StudentDashboard() {
  return (
    <AuthGate>
      <Inner />
    </AuthGate>
  );
}

function Inner() {
  const [tab, setTab] = useTab(tabs, "/dashboard");
  const { user, data } = useStore();
  if (!user || !data) return null;
  const level = levelFromXp(data.xp);
  return (
    <DashShell
      tabs={tabs}
      current={tab}
      onTab={setTab}
      title="Student"
      badge={
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-2xl">{user.avatar}</span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="text-xs text-gold-400">Level {level} · {data.xp} XP</p>
          </div>
        </div>
      }
    >
      {tab === "overview" && <Overview />}
      {tab === "courses" && <MyCourses />}
      {tab === "certificates" && <Certificates />}
      {tab === "achievements" && <Achievements />}
      {tab === "wishlist" && <Wishlist />}
      {tab === "settings" && <SettingsTab />}
    </DashShell>
  );
}

function useEnrolled() {
  const { data } = useStore();
  return useMemo(
    () =>
      Object.entries(data?.enrollments ?? {})
        .map(([slug, e]) => {
          const c = getCourse(slug);
          if (!c) return null;
          const total = allLessons(c).length;
          return { course: c, e, total, pct: Math.round((e.completed.length / total) * 100) };
        })
        .filter(Boolean)
        .sort((a, b) => b!.e.enrolledAt.localeCompare(a!.e.enrolledAt)) as { course: ReturnType<typeof getCourse> & {}; e: { enrolledAt: string; completed: string[]; lastLesson?: string; completedAt?: string }; total: number; pct: number }[],
    [data],
  );
}

function Overview() {
  const { user, data } = useStore();
  const enrolled = useEnrolled();
  if (!user || !data) return null;
  const inProgress = enrolled.filter((x) => x.pct < 100);
  const completed = enrolled.filter((x) => x.pct === 100);
  const level = levelFromXp(data.xp);
  const xpInLevel = data.xp % 250;
  const lessonsDone = enrolled.reduce((a, x) => a + x.e.completed.length, 0);
  const minutes = enrolled.reduce((a, x) => a + allLessons(x.course).filter((l) => x.e.completed.includes(l.id)).reduce((s, l) => s + l.duration, 0), 0);
  const cont = inProgress[0];
  const upcoming = inProgress
    .flatMap((x) => allLessons(x.course).filter((l) => !x.e.completed.includes(l.id)).slice(0, 1).map((l) => ({ l, c: x.course })))
    .slice(0, 4);
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const badges = computeBadges(data);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 p-7 text-white shadow-xl sm:p-8">
          <div className="bg-dots pointer-events-none absolute inset-0 opacity-20" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 animate-blob bg-gold-400/30 blur-2xl" />
          <div className="relative flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-brand-100/90">{greet},</p>
              <h1 className="font-display text-3xl font-semibold sm:text-4xl">
                {user.name.split(" ")[0]} <motion.span className="inline-block origin-[70%_70%]" animate={{ rotate: [0, 18, -8, 18, 0] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}>👋</motion.span>
              </h1>
              <p className="mt-2 max-w-md text-brand-100/90">
                {data.streak > 1 ? `You're on a ${data.streak}-day streak! Keep the fire going today.` : "Ready to learn something amazing today?"}
              </p>
              {cont && (
                <Link href={`/learn/${cont.course.slug}`} className={btn.gold + " mt-5"}><PlayCircle size={18} /> Continue learning</Link>
              )}
              {!cont && (
                <Link href="/courses" className={btn.gold + " mt-5"}><Sparkles size={18} /> Find your first course</Link>
              )}
            </div>
            <Mascot className="hidden h-36 w-36 shrink-0 sm:block" mood="wave" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card flex flex-col justify-between p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted">Your level</p>
              <p className="font-display text-4xl font-semibold text-brand-700 dark:text-brand-400">Level {level}</p>
            </div>
            <motion.div animate={{ rotate: [0, -10, 10, 0], y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }} className="grid h-16 w-16 place-items-center rounded-2xl bg-gold-100 text-4xl dark:bg-gold-500/15">🏅</motion.div>
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs font-semibold"><span>{xpInLevel} / 250 XP</span><span className="text-muted">{250 - xpInLevel} XP to level {level + 1}</span></div>
            <ProgressBar value={(xpInLevel / 250) * 100} color="bg-gradient-to-r from-brand-500 to-gold-500" className="!h-3.5" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-orange-50 p-3 dark:bg-orange-500/10">
              <p className="flex items-center gap-1 text-xs font-semibold text-orange-600"><Flame size={14} className="animate-wiggle" /> Streak</p>
              <p className="font-display text-2xl font-semibold">{data.streak} days</p>
            </div>
            <div className="rounded-2xl bg-brand-50 p-3 dark:bg-brand-900/30">
              <p className="flex items-center gap-1 text-xs font-semibold text-brand-600"><Zap size={14} /> Total XP</p>
              <p className="font-display text-2xl font-semibold">{data.xp.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<BookOpen size={20} />} tint="bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300" value={enrolled.length} label="Enrolled courses" delay={0.05} />
        <StatCard icon={<CheckCircle2 size={20} />} tint="bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" value={lessonsDone} label="Lessons completed" delay={0.1} />
        <StatCard icon={<Award size={20} />} tint="bg-gold-100 text-gold-700 dark:bg-gold-500/15 dark:text-gold-400" value={completed.length} label="Certificates" delay={0.15} />
        <StatCard icon={<Clock size={20} />} tint="bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" value={formatDuration(minutes)} label="Learning time" delay={0.2} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Continue learning</h2>
            <Link href="/dashboard?tab=courses" className="text-sm font-semibold text-brand-600 hover:underline">See all</Link>
          </div>
          {inProgress.length === 0 ? (
            <Empty text="No courses in progress. Explore the catalog to start learning!" />
          ) : (
            <ul className="mt-5 space-y-4">
              {inProgress.slice(0, 3).map((x, i) => (
                <motion.li key={x.course.slug} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex flex-col gap-4 rounded-2xl border border-line p-4 transition hover:border-brand-300 hover:shadow-md sm:flex-row sm:items-center">
                  <ProgressRing value={x.pct} size={68} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug">{x.course.title}</p>
                    <p className="mt-1 flex flex-wrap gap-x-4 text-xs text-muted">
                      <span className="flex items-center gap-1"><BookOpen size={12} /> {x.e.completed.length}/{x.total} lessons</span>
                      <span>{getInstructor(x.course.instructorId).name}</span>
                    </p>
                  </div>
                  <Link href={`/learn/${x.course.slug}`} className={btn.small}><PlayCircle size={14} /> Continue</Link>
                </motion.li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><CalendarClock size={20} className="text-brand-600" /> Upcoming lessons</h2>
          {upcoming.length === 0 ? (
            <Empty text="You're all caught up!" />
          ) : (
            <ul className="mt-5 space-y-3">
              {upcoming.map(({ l, c }, i) => {
                const d = new Date(Date.now() + (i + 1) * 86400000 * (i === 0 ? 0.3 : 1));
                return (
                  <li key={l.id} className="flex items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface-3 text-center leading-none">
                      <span>
                        <span className="block text-[10px] font-bold uppercase text-brand-600">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                        <span className="font-display text-lg font-semibold">{d.getDate()}</span>
                      </span>
                    </span>
                    <Link href={`/learn/${c.slug}?lesson=${l.id}`} className="min-w-0 flex-1 hover:text-brand-600">
                      <p className="truncate text-sm font-semibold">{l.title}</p>
                      <p className="truncate text-xs text-muted">{c.title} · {l.duration} min</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Learning activity</h2>
            <span className="rounded-full bg-surface-3 px-3 py-1 text-xs font-semibold text-muted">This week</span>
          </div>
          <div className="mt-6">
            <BarChart unit="m" data={[{ label: "Mon", value: 35 }, { label: "Tue", value: 52 }, { label: "Wed", value: 28 }, { label: "Thu", value: 64 }, { label: "Fri", value: 45 }, { label: "Sat", value: 80 }, { label: "Sun", value: 22 + lessonsDone }]} />
          </div>
        </section>
        <section className="card p-6">
          <h2 className="font-display text-xl font-semibold">Recent activity</h2>
          {data.activity.length === 0 ? (
            <Empty text="Your learning milestones will show up here." />
          ) : (
            <ol className="relative mt-5 space-y-4 border-l-2 border-dashed border-line pl-5">
              {data.activity.slice(0, 6).map((a) => (
                <li key={a.id} className="relative">
                  <span className="absolute -left-[29px] top-0.5 grid h-4 w-4 place-items-center rounded-full bg-brand-500 ring-4 ring-surface" />
                  <p className="text-sm">{a.text}</p>
                  <p className="text-xs text-muted">{timeAgo(a.at)}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <section className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Badges</h2>
          <Link href="/dashboard?tab=achievements" className="text-sm font-semibold text-brand-600 hover:underline">{badges.filter((b) => b.earned).length}/{badges.length} earned</Link>
        </div>
        <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-1">
          {badges.map((b, i) => (
            <motion.div key={b.id} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05, type: "spring" }} whileHover={{ y: -6, rotate: 4 }} className={`flex w-28 shrink-0 flex-col items-center rounded-2xl p-3 text-center ${b.earned ? "bg-gold-100 dark:bg-gold-500/10" : "bg-surface-3 opacity-50 grayscale"}`} title={b.desc}>
              <span className="text-3xl">{b.emoji}</span>
              <span className="mt-1 text-xs font-semibold">{b.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold">Recommended for you</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {courses.filter((c) => !data.enrollments[c.slug]).slice(0, 3).map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
        </div>
      </section>
    </div>
  );
}

function MyCourses() {
  const enrolled = useEnrolled();
  const [filter, setFilter] = useState<"all" | "progress" | "done">("all");
  const list = enrolled.filter((x) => (filter === "all" ? true : filter === "done" ? x.pct === 100 : x.pct < 100));
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">My courses</h1>
        <div className="flex gap-2">
          {([["all", "All"], ["progress", "In progress"], ["done", "Completed"]] as const).map(([id, l]) => (
            <button key={id} onClick={() => setFilter(id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === id ? "bg-brand-600 text-white" : "border border-line bg-surface text-ink-soft"}`}>{l}</button>
          ))}
        </div>
      </div>
      {list.length === 0 ? (
        <div className="card mt-6 p-10"><Empty text="Nothing here yet." cta /></div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {list.map((x, i) => (
            <motion.div key={x.course.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card flex gap-4 overflow-hidden p-4">
              <CourseArt category={x.course.category} seed={x.course.slug} className="h-28 w-36 shrink-0 rounded-2xl" />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="font-semibold leading-snug">{x.course.title}</p>
                <p className="text-xs text-muted">{getInstructor(x.course.instructorId).name}</p>
                <div className="mt-auto pt-3">
                  <div className="mb-1 flex justify-between text-xs"><span className="text-muted">{x.e.completed.length}/{x.total} lessons</span><b>{x.pct}%</b></div>
                  <ProgressBar value={x.pct} />
                  <div className="mt-3 flex gap-2">
                    <Link href={`/learn/${x.course.slug}`} className={btn.small}>{x.pct === 100 ? "Review" : "Continue"}</Link>
                    {x.pct === 100 && <Link href={`/certificate/${x.course.slug}`} className={btn.smallGhost}><Award size={13} /> Certificate</Link>}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function Certificates() {
  const enrolled = useEnrolled().filter((x) => x.pct === 100);
  const { user } = useStore();
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Certificates</h1>
      <p className="mt-1 text-muted">Finish every lesson in a course to unlock its certificate.</p>
      {enrolled.length === 0 ? (
        <div className="card mt-6 p-10"><Empty text="Complete a course to earn your first certificate. You've got this!" cta /></div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {enrolled.map((x, i) => (
            <motion.div key={x.course.slug} initial={{ opacity: 0, rotate: -2, y: 20 }} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6, rotate: 0.5 }} className="relative overflow-hidden rounded-[1.5rem] border-4 border-gold-200 bg-gradient-to-br from-white to-gold-100 p-6 text-slate-900 shadow-lg dark:border-gold-500/40">
              <Medal className="absolute -right-4 -top-4 h-28 w-28 text-gold-300/60" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-700">Certificate of completion</p>
              <p className="mt-3 font-display text-xl font-semibold">{x.course.title}</p>
              <p className="mt-1 text-sm text-slate-600">Awarded to {user?.name}</p>
              <p className="text-xs text-slate-500">{new Date(x.e.completedAt ?? Date.now()).toLocaleDateString("en-US", { dateStyle: "long" })}</p>
              <Link href={`/certificate/${x.course.slug}`} className={btn.small + " mt-5"}><GraduationCap size={14} /> View & print</Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function Achievements() {
  const { data } = useStore();
  if (!data) return null;
  const badges = computeBadges(data);
  const quizzes = Object.entries(data.quizScores);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Achievements</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {badges.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05, type: "spring" }} whileHover={{ y: -6 }} className={`card relative p-5 text-center ${b.earned ? "" : "opacity-60"}`}>
            {b.earned && <span className="absolute right-3 top-3 text-brand-500"><CheckCircle2 size={18} /></span>}
            <motion.span className={`mx-auto grid h-20 w-20 place-items-center rounded-full text-4xl ${b.earned ? "bg-gradient-to-br from-gold-200 to-gold-400 shadow-lg shadow-gold-500/30" : "bg-surface-3 grayscale"}`} animate={b.earned ? { rotate: [0, -6, 6, 0] } : {}} transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}>
              {b.emoji}
            </motion.span>
            <p className="mt-3 font-semibold">{b.name}</p>
            <p className="text-xs text-muted">{b.desc}</p>
          </motion.div>
        ))}
      </div>
      <section className="card p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><ListChecks size={20} className="text-brand-600" /> Quiz scores</h2>
        {quizzes.length === 0 ? (
          <Empty text="Take a checkpoint quiz in any course to see your scores." />
        ) : (
          <ul className="mt-4 space-y-3">
            {quizzes.map(([k, s]) => {
              const c = courses.find((c) => c.modules.some((m) => m.lessons.some((l) => l.id === k)));
              const m = c?.modules.find((m) => m.lessons.some((l) => l.id === k));
              return (
                <li key={k} className="flex items-center gap-4">
                  <span className="min-w-0 flex-1 truncate text-sm"><b>{m?.title ?? k}</b> <span className="text-muted">· {c?.title}</span></span>
                  <div className="w-32"><ProgressBar value={s} color={s >= 75 ? "bg-brand-500" : "bg-gold-500"} /></div>
                  <b className="w-12 text-right text-sm">{s}%</b>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function Wishlist() {
  const { data } = useStore();
  const list = (data?.wishlist ?? []).map(getCourse).filter(Boolean);
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold">Wishlist</h1>
      {list.length === 0 ? (
        <div className="card mt-6 p-10"><Empty text="Tap the heart on any course to save it here." cta /></div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c, i) => <CourseCard key={c!.slug} course={c!} index={i} />)}
        </div>
      )}
    </div>
  );
}

function SettingsTab() {
  const { user, data, updateProfile, updatePrefs, toast, state, toggleTheme, resetDemo } = useStore();
  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [err, setErr] = useState("");
  if (!user || !data) return null;
  const avatars = ["🦊", "🐼", "🦉", "🐯", "🐸", "🦄", "🐧", "🐨", "🦁", "🐙", "🚀", "🌟"];
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErr("Name must be at least 2 characters.");
      toast("error", "Profile not saved", "Please check your name.");
      return;
    }
    setErr("");
    updateProfile({ name: name.trim(), bio: bio.trim() });
    toast("success", "Profile updated ✨");
  };
  const Toggle = ({ on, onChange, label, desc }: { on: boolean; onChange: () => void; label: string; desc: string }) => (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-sm text-muted">{desc}</p>
      </div>
      <button role="switch" aria-checked={on} aria-label={label} onClick={onChange} className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-brand-600" : "bg-line"}`}>
        <motion.span layout className="absolute top-1 h-5 w-5 rounded-full bg-white shadow" style={{ left: on ? 24 : 4 }} />
      </button>
    </div>
  );
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Profile & settings</h1>
      <form onSubmit={save} className="card p-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><Pencil size={18} /> Profile</h2>
        <p className="mt-4 text-sm font-semibold">Avatar</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {avatars.map((a) => (
            <motion.button type="button" key={a} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} onClick={() => { updateProfile({ avatar: a }); toast("success", `Avatar changed to ${a}`); }} className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl transition ${user.avatar === a ? "bg-brand-600 shadow-lg ring-4 ring-brand-200" : "bg-surface-3"}`} aria-label={`Choose avatar ${a}`} aria-pressed={user.avatar === a}>
              {a}
            </motion.button>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className={input} aria-invalid={!!err} />
            {err && <span className="mt-1 block text-xs text-rose-600">{err}</span>}
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Email</span>
            <input value={user.email} disabled className={input + " opacity-60"} />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-semibold">Bio</span>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className={input} placeholder="Tell instructors a little about you" />
        </label>
        <button className={btn.primary + " mt-5"}>Save profile</button>
      </form>

      <section className="card divide-y divide-line p-6">
        <h2 className="pb-2 font-display text-xl font-semibold">Preferences</h2>
        <Toggle on={state.theme === "dark"} onChange={toggleTheme} label="Dark mode" desc="Easy on the eyes for night-time study." />
        <Toggle on={data.prefs.emailNotifs} onChange={() => { updatePrefs({ emailNotifs: !data.prefs.emailNotifs }); toast("success", "Preference saved"); }} label="Email reminders" desc="Streak reminders and new course alerts (demo)." />
        <Toggle on={data.prefs.autoplay} onChange={() => { updatePrefs({ autoplay: !data.prefs.autoplay }); toast("success", "Preference saved"); }} label="Autoplay next lesson" desc="Jump straight into the next video." />
        <Toggle on={data.prefs.kidMode} onChange={() => { updatePrefs({ kidMode: !data.prefs.kidMode }); toast("success", data.prefs.kidMode ? "Kid-safe mode off" : "Kid-safe mode on 🧸"); }} label="Kid-safe mode" desc="Show only kid-friendly courses in the catalog." />
      </section>

      <section className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">Reset demo data</h2>
          <p className="text-sm text-muted">Restore the original demo accounts, progress and courses in this browser.</p>
        </div>
        <button onClick={() => { resetDemo(); toast("info", "Demo data reset", "You've been signed out."); }} className={btn.ghost + " !text-rose-600"}><RotateCcw size={16} /> Reset</button>
      </section>
    </div>
  );
}

function Empty({ text, cta }: { text: string; cta?: boolean }) {
  return (
    <div className="grid place-items-center py-8 text-center">
      <Mascot className="h-24 w-24" />
      <p className="mt-3 max-w-xs text-sm text-muted">{text}</p>
      {cta && <Link href="/courses" className={btn.small + " mt-4"}><Star size={14} /> Browse courses</Link>}
    </div>
  );
}

