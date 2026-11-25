"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Award, CheckCircle2, Circle, Download, FileText, Gauge, ListChecks, Maximize, NotebookPen, Pause, Play, PlayCircle, Save, Subtitles, Volume2, Menu, X,
} from "lucide-react";
import AuthGate from "@/components/AuthGate";
import EnrollButton from "@/components/EnrollButton";
import Quiz from "@/components/Quiz";
import { CourseArt, Avatar } from "@/components/Art";
import { btn, input, ProgressRing } from "@/components/ui";
import { allLessons, getCourse, getInstructor, quizzes } from "@/lib/data";
import { useProgress, useStore } from "@/lib/store";

const DEMO_SECONDS = 24;

export default function Classroom({ slug }: { slug: string }) {
  return (
    <AuthGate>
      <ClassroomInner slug={slug} />
    </AuthGate>
  );
}

function ClassroomInner({ slug }: { slug: string }) {
  const course = getCourse(slug)!;
  const lessons = useMemo(() => allLessons(course), [course]);
  const params = useSearchParams();
  const router = useRouter();
  const { data, completeLesson, setLastLesson, saveNote, toast, celebrate } = useStore();
  const { enrolled, pct, done, total, enrollment } = useProgress(slug);
  const lessonId = params.get("lesson") ?? enrollment?.lastLesson ?? lessons.find((l) => !enrollment?.completed.includes(l.id))?.id ?? lessons[0].id;
  const index = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
  const lesson = lessons[index];
  const isDone = !!enrollment?.completed.includes(lesson.id);
  const [tab, setTab] = useState<"overview" | "resources" | "notes">("overview");
  const [sidebar, setSidebar] = useState(false);
  const noteKey = `${slug}:${lesson.id}`;
  const [note, setNote] = useState("");
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setNote(data?.notes[noteKey] ?? "");
    setT(0);
    setPlaying(false);
    if (enrolled) setLastLesson(slug, lesson.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noteKey]);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setT((x) => {
        const n = x + 0.25 * speed;
        if (n >= DEMO_SECONDS) {
          setPlaying(false);
          return DEMO_SECONDS;
        }
        return n;
      });
    }, 250);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, speed]);

  useEffect(() => {
    if (t >= DEMO_SECONDS && !isDone && lesson.type !== "quiz") {
      toast("info", "Lesson finished", "Mark it complete to earn +20 XP.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t >= DEMO_SECONDS]);

  if (!enrolled) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <CourseArt category={course.category} seed={course.slug} className="mx-auto aspect-video w-full rounded-3xl" />
        <h1 className="mt-6 font-display text-3xl font-semibold">Enroll to open the classroom</h1>
        <p className="mt-2 text-muted">{course.title}</p>
        <div className="mt-6 flex justify-center gap-3">
          <EnrollButton course={course} />
          <Link href={`/courses/${slug}`} className={btn.ghost}>View details</Link>
        </div>
      </div>
    );
  }

  const go = (i: number) => {
    if (i < 0 || i >= lessons.length) return;
    router.push(`/learn/${slug}?lesson=${lessons[i].id}`, { scroll: false });
    setSidebar(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const markDone = () => {
    if (isDone) return;
    completeLesson(slug, lesson.id);
    const finishing = done + 1 >= total;
    celebrate();
    toast("xp", finishing ? "Course complete! +220 XP 🏆" : "Lesson complete! +20 XP", finishing ? "Your certificate is ready in the dashboard." : lesson.title);
  };
  const download = (name: string, content: string) => {
    const blob = new Blob([content], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("success", "Download started", name);
  };
  const resources = [
    { name: `${slug}-${lesson.id}-slides.md`, label: "Lesson slides (summary)", size: "12 KB" },
    { name: `${slug}-${lesson.id}-worksheet.md`, label: "Practice worksheet", size: "8 KB" },
    { name: `${slug}-cheatsheet.md`, label: "Course cheat sheet", size: "16 KB" },
  ];
  const fmt = (s: number) => {
    const total = lesson.duration * 60;
    const v = Math.round((s / DEMO_SECONDS) * total);
    return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
  };
  const ins = getInstructor(course.instructorId);

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-4 border-b border-line p-5">
        <ProgressRing value={pct} size={60} />
        <div className="min-w-0">
          <p className="text-xs text-muted">Your progress</p>
          <p className="font-semibold">{done} of {total} lessons</p>
          {pct === 100 && <Link href={`/certificate/${slug}`} className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-gold-600 hover:underline"><Award size={13} /> View certificate</Link>}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {course.modules.map((m, mi) => (
          <div key={m.id} className="mb-3">
            <p className="px-2 py-2 text-xs font-bold uppercase tracking-wider text-muted">Chapter {mi + 1} · {m.title}</p>
            <ul>
              {m.lessons.map((l) => {
                const i = lessons.findIndex((x) => x.id === l.id);
                const active = l.id === lesson.id;
                const complete = enrollment?.completed.includes(l.id);
                return (
                  <li key={l.id}>
                    <button onClick={() => go(i)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${active ? "bg-brand-600 text-white shadow-md" : "hover:bg-surface-3"}`} aria-current={active ? "step" : undefined}>
                      {complete ? <CheckCircle2 size={18} className={active ? "text-white" : "text-brand-500"} /> : l.type === "quiz" ? <ListChecks size={18} className={active ? "text-white" : "text-gold-600"} /> : <Circle size={18} className={active ? "text-white" : "text-muted"} />}
                      <span className="flex-1 leading-snug">{l.title}</span>
                      <span className={`text-xs ${active ? "text-white/80" : "text-muted"}`}>{l.duration}m</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted hover:text-brand-600"><ArrowLeft size={14} /> Dashboard</Link>
          <h1 className="truncate font-display text-xl font-semibold sm:text-2xl">{course.title}</h1>
        </div>
        <button onClick={() => setSidebar(true)} className={btn.smallGhost + " lg:hidden"}><Menu size={14} /> Chapters</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-3xl bg-brand-950 shadow-2xl">
            {lesson.type === "quiz" ? (
              <div className="bg-surface p-6 sm:p-10">
                <Quiz questions={quizzes[course.category]} quizKey={lesson.id} onPass={() => !isDone && completeLesson(slug, lesson.id)} />
              </div>
            ) : (
              <div className="relative">
                <div className="relative aspect-video">
                  <CourseArt category={course.category} seed={lesson.id} className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    <span className={`h-2 w-2 rounded-full ${playing ? "animate-pulse bg-rose-500" : "bg-white/60"}`} /> Lesson {index + 1} · Demo player
                  </div>
                  <AnimatePresence>
                    {!playing && (
                      <motion.button initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.4, opacity: 0 }} onClick={() => setPlaying(true)} className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 shadow-2xl transition hover:scale-110" aria-label="Play lesson">
                        <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
                        <Play size={34} className="relative ml-1 fill-brand-700" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                  {playing && (
                    <motion.p key={Math.floor(t / 6)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-20 left-1/2 w-[90%] -translate-x-1/2 rounded-lg bg-black/60 px-3 py-1.5 text-center text-sm text-white">
                      {["Welcome back! Let's dive in.", `Today: ${lesson.title}.`, "Try pausing to take a quick note.", "Great job, you're nearly there!"][Math.min(3, Math.floor(t / 6))]}
                    </motion.p>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <input
                      type="range"
                      min={0}
                      max={DEMO_SECONDS}
                      step={0.25}
                      value={t}
                      onChange={(e) => setT(Number(e.target.value))}
                      className="w-full accent-gold-400"
                      aria-label="Seek"
                    />
                    <div className="mt-1 flex items-center gap-3 text-sm">
                      <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"} className="hover:text-gold-400">{playing ? <Pause size={20} /> : <Play size={20} />}</button>
                      <Volume2 size={18} aria-hidden="true" />
                      <span className="tabular-nums">{fmt(t)} / {lesson.duration}:00</span>
                      <span className="ml-auto flex items-center gap-3">
                        <button onClick={() => setSpeed(speed === 2 ? 1 : speed + 0.5)} className="flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold hover:bg-white/25" aria-label="Playback speed"><Gauge size={14} /> {speed}x</button>
                        <Subtitles size={18} aria-hidden="true" />
                        <Maximize size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button onClick={() => go(index - 1)} disabled={index === 0} className={btn.ghost + " disabled:opacity-40"}><ArrowLeft size={16} /> Previous</button>
            {lesson.type !== "quiz" && (
              <motion.button whileTap={{ scale: 0.95 }} onClick={markDone} disabled={isDone} className={isDone ? btn.ghost + " !text-brand-600" : btn.gold}>
                <CheckCircle2 size={18} /> {isDone ? "Completed" : "Mark as complete"}
              </motion.button>
            )}
            <button onClick={() => go(index + 1)} disabled={index === lessons.length - 1} className={btn.primary + " disabled:opacity-40"}>Next lesson <ArrowRight size={16} /></button>
          </div>

          <div className="card mt-6">
            <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line px-3" role="tablist">
              {([
                ["overview", "Overview", <PlayCircle key="o" size={16} />],
                ["resources", "Resources", <Download key="r" size={16} />],
                ["notes", "My notes", <NotebookPen key="n" size={16} />],
              ] as const).map(([id, label, icon]) => (
                <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`relative flex shrink-0 items-center gap-2 px-4 py-4 text-sm font-semibold transition ${tab === id ? "text-brand-700 dark:text-brand-400" : "text-muted hover:text-ink"}`}>
                  {icon} {label}
                  {tab === id && <motion.span layoutId="class-tab" className="absolute inset-x-2 bottom-0 h-1 rounded-full bg-brand-600" />}
                </button>
              ))}
            </div>
            <div className="p-6">
              {tab === "overview" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-600">{lesson.moduleTitle}</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold">{lesson.title}</h2>
                  <p className="mt-3 leading-relaxed text-ink-soft">{lesson.description}</p>
                  <div className="mt-6 flex items-center gap-3 rounded-2xl bg-surface-2 p-4">
                    <Avatar person={ins} size={44} />
                    <div className="text-sm">
                      <p className="font-semibold">{ins.name}</p>
                      <p className="text-muted">Questions? Ask in the course Q&A (demo).</p>
                    </div>
                  </div>
                </motion.div>
              )}
              {tab === "resources" && (
                <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  {resources.map((r) => (
                    <li key={r.name} className="flex items-center gap-4 rounded-2xl border border-line p-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300"><FileText size={20} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{r.label}</p>
                        <p className="truncate text-xs text-muted">{r.name} · {r.size}</p>
                      </div>
                      <button
                        onClick={() => download(r.name, `# ${course.title}\n\n## ${r.label}\n\nLesson: ${lesson.title}\nModule: ${lesson.moduleTitle}\n\n${lesson.description}\n\n### Key objectives\n${course.objectives.map((o) => `- ${o}`).join("\n")}\n\n_EDUVERSE demo resource_\n`)}
                        className={btn.small}
                      >
                        <Download size={14} /> Download
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
              {tab === "notes" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <label htmlFor="note" className="text-sm font-semibold">Notes for “{lesson.title}”</label>
                  <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} rows={7} placeholder="Write key ideas, questions or a quick summary…" className={input + " mt-2"} />
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-muted">{note.length} characters · saved in this browser</p>
                    <button
                      onClick={() => {
                        saveNote(noteKey, note);
                        toast("success", "Note saved ✏️");
                      }}
                      className={btn.small}
                    >
                      <Save size={14} /> Save note
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <aside className="card hidden h-fit max-h-[calc(100vh-7rem)] overflow-hidden lg:sticky lg:top-24 lg:block">{nav}</aside>
      </div>

      <AnimatePresence>
        {sidebar && (
          <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-brand-950/50" onClick={() => setSidebar(false)} aria-label="Close chapters" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-bg">
              <button onClick={() => setSidebar(false)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface-3" aria-label="Close"><X size={16} /></button>
              {nav}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
