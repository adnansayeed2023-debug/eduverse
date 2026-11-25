"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  BarChart3, BookPlus, DollarSign, Edit3, Eye, LayoutDashboard, Library, MessageSquareQuote, Plus, Send, Star, Trash2, Users, X, Save, TrendingUp,
} from "lucide-react";
import AuthGate from "@/components/AuthGate";
import DashShell, { StatCard, useTab } from "@/components/DashShell";
import { AreaChart, BarChart, Donut } from "@/components/Charts";
import { Avatar, CourseArt } from "@/components/Art";
import { btn, input, Pill, ProgressBar, Stars } from "@/components/ui";
import { categories, courses, instructors, allLessons, type CategoryId, type Level } from "@/lib/data";
import { useStore, type CustomCourse } from "@/lib/store";

const tabs = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { id: "courses", label: "My courses", icon: <Library size={18} /> },
  { id: "create", label: "Create course", icon: <BookPlus size={18} /> },
  { id: "students", label: "Students", icon: <Users size={18} /> },
  { id: "feedback", label: "Feedback", icon: <MessageSquareQuote size={18} /> },
  { id: "revenue", label: "Revenue", icon: <DollarSign size={18} /> },
];

const statusStyle: Record<CustomCourse["status"], string> = {
  draft: "bg-surface-3 text-ink-soft",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  published: "bg-brand-100 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300",
  rejected: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};

const demoStudents = [
  { name: "Aisha Rahman", avatar: "🦊", country: "🇦🇪", progress: 82, last: "2h ago" },
  { name: "Omar Farouk", avatar: "🐯", country: "🇪🇬", progress: 64, last: "5h ago" },
  { name: "Chloe Bennett", avatar: "🐼", country: "🇬🇧", progress: 100, last: "1d ago" },
  { name: "Kenji Sato", avatar: "🐙", country: "🇯🇵", progress: 37, last: "1d ago" },
  { name: "Fatima Zahra", avatar: "🦄", country: "🇲🇦", progress: 91, last: "2d ago" },
  { name: "Lucas Moreau", avatar: "🐧", country: "🇫🇷", progress: 18, last: "3d ago" },
  { name: "Priya Shah", avatar: "🌟", country: "🇮🇳", progress: 55, last: "4d ago" },
  { name: "Noah Williams", avatar: "🦁", country: "🇺🇸", progress: 73, last: "6d ago" },
];

export default function InstructorDashboard() {
  return (
    <AuthGate roles={["instructor", "admin"]}>
      <Inner />
    </AuthGate>
  );
}

function useMine() {
  const { user, state } = useStore();
  const profile = instructors.find((i) => i.name === user?.name) ?? instructors[0];
  const own = courses.filter((c) => c.instructorId === profile.id);
  const custom = state.customCourses.filter((c) => c.authorEmail === user?.email);
  return { profile, own, custom };
}

function Inner() {
  const [tab, setTab] = useTab(tabs, "/instructor");
  const [editing, setEditing] = useState<CustomCourse | null>(null);
  const { profile } = useMine();
  const { user } = useStore();
  const openEditor = (c: CustomCourse | null) => {
    setEditing(c);
    setTab("create");
  };
  return (
    <DashShell
      tabs={tabs}
      current={tab}
      onTab={(t) => {
        if (t === "create") setEditing(null);
        setTab(t);
      }}
      title="Instructor"
      badge={
        <div className="mt-3 flex items-center gap-3">
          <Avatar person={profile} size={48} className="ring-2 ring-white/30" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{user?.name}</p>
            <p className="truncate text-xs text-gold-400">{profile.title}</p>
          </div>
        </div>
      }
    >
      {tab === "overview" && <Overview />}
      {tab === "courses" && <MyCourses onEdit={openEditor} />}
      {tab === "create" && <Editor key={editing?.id ?? "new"} initial={editing} onDone={() => setTab("courses")} />}
      {tab === "students" && <Students />}
      {tab === "feedback" && <Feedback />}
      {tab === "revenue" && <Revenue />}
    </DashShell>
  );
}

function Overview() {
  const { profile, own, custom } = useMine();
  const students = own.reduce((a, c) => a + c.students, 0) || 1240;
  const revenue = own.reduce((a, c) => a + c.price * c.students * 0.012, 0) || 4820;
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card relative overflow-hidden p-6 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-brand-500 via-brand-600 to-gold-500" />
        <div className="relative flex flex-col gap-5 pt-10 sm:flex-row sm:items-end">
          <div className="w-fit rounded-full bg-surface p-1.5 shadow-xl"><Avatar person={profile} size={104} /></div>
          <div className="flex-1">
            <h1 className="font-display text-3xl font-semibold">{profile.name}</h1>
            <p className="text-brand-700 dark:text-brand-400">{profile.title}</p>
            <p className="mt-2 max-w-2xl text-sm text-muted">{profile.bio}</p>
          </div>
          <Link href="/instructor?tab=create" className={btn.primary}><Plus size={16} /> New course</Link>
        </div>
      </motion.div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<Users size={20} />} tint="bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300" value={students.toLocaleString()} label="Total students" sub="+12% this month" />
        <StatCard icon={<Library size={20} />} tint="bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" value={own.length + custom.length} label="Courses" delay={0.05} />
        <StatCard icon={<Star size={20} />} tint="bg-gold-100 text-gold-700 dark:bg-gold-500/15 dark:text-gold-400" value={profile.rating} label="Average rating" delay={0.1} />
        <StatCard icon={<DollarSign size={20} />} tint="bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" value={`$${Math.round(revenue).toLocaleString()}`} label="Revenue (demo)" sub="+8.4% vs last month" delay={0.15} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="card p-6">
          <h2 className="font-display text-xl font-semibold">Course performance</h2>
          <p className="text-sm text-muted">Enrollments and completions, last 6 months</p>
          <div className="mt-4">
            <AreaChart labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]} series={[{ name: "Enrollments", color: "#10b981", values: [320, 410, 380, 520, 610, 740] }, { name: "Completions", color: "#d4a940", values: [120, 160, 190, 230, 300, 360] }]} />
          </div>
        </section>
        <section className="card p-6">
          <h2 className="font-display text-xl font-semibold">Students by age group</h2>
          <div className="mt-6">
            <Donut parts={[{ label: "Kids (6–12)", value: 28, color: "#f59e0b" }, { label: "Teens (13–18)", value: 34, color: "#10b981" }, { label: "University & Pro", value: 38, color: "#6366f1" }]} />
          </div>
        </section>
      </div>
      <section className="card p-6">
        <h2 className="font-display text-xl font-semibold">Top courses</h2>
        <ul className="mt-4 space-y-4">
          {own.map((c) => (
            <li key={c.slug} className="flex items-center gap-4">
              <CourseArt category={c.category} seed={c.slug} className="h-14 w-20 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{c.title}</p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted"><Stars value={c.rating} size={11} /> {c.students.toLocaleString()} students</div>
              </div>
              <div className="hidden w-40 sm:block"><ProgressBar value={Math.min(100, Math.round(c.students / 250))} /></div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function MyCourses({ onEdit }: { onEdit: (c: CustomCourse) => void }) {
  const { own, custom } = useMine();
  const { deleteCustomCourse, saveCustomCourse, toast } = useStore();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">My courses</h1>
        <Link href="/instructor?tab=create" className={btn.primary}><Plus size={16} /> Create course</Link>
      </div>
      <section className="card overflow-hidden">
        <div className="border-b border-line p-5"><h2 className="font-semibold">Drafts & submissions</h2></div>
        {custom.length === 0 ? (
          <p className="p-6 text-sm text-muted">No drafts yet. Create a course to see it here.</p>
        ) : (
          <ul className="divide-y divide-line">
            <AnimatePresence>
              {custom.map((c) => (
                <motion.li key={c.id} layout exit={{ opacity: 0, x: 40 }} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                  <CourseArt category={c.category} seed={c.id} className="h-16 w-24 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-xs text-muted">{categories.find((x) => x.id === c.category)?.name} · {c.level} · {c.lessons.length} lessons · {c.price ? `$${c.price}` : "Free"}</p>
                  </div>
                  <Pill className={statusStyle[c.status]}>{c.status === "pending" ? "In review" : c.status}</Pill>
                  <div className="flex gap-2">
                    {c.status === "draft" && (
                      <button onClick={() => { saveCustomCourse({ ...c, status: "pending" }); toast("success", "Submitted for review 🚀", "An admin will review it soon."); }} className={btn.small}><Send size={13} /> Submit</button>
                    )}
                    <button onClick={() => onEdit(c)} className={btn.smallGhost} aria-label={`Edit ${c.title}`}><Edit3 size={13} /> Edit</button>
                    <button onClick={() => { deleteCustomCourse(c.id); toast("info", "Course deleted", c.title); }} className={btn.smallGhost + " !text-rose-600"} aria-label={`Delete ${c.title}`}><Trash2 size={13} /></button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>
      <section>
        <h2 className="mb-4 font-semibold">Published courses</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {own.map((c) => (
            <div key={c.slug} className="card flex gap-4 p-4">
              <CourseArt category={c.category} seed={c.slug} className="h-24 w-32 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{c.title}</p>
                <p className="mt-1 text-xs text-muted">{allLessons(c).length} lessons · {c.students.toLocaleString()} students · ⭐ {c.rating}</p>
                <div className="mt-3 flex gap-2">
                  <Pill className={statusStyle.published}>Published</Pill>
                  <Link href={`/courses/${c.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"><Eye size={13} /> View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Editor({ initial, onDone }: { initial: CustomCourse | null; onDone: () => void }) {
  const { saveCustomCourse, toast, celebrate } = useStore();
  const [f, setF] = useState({
    title: initial?.title ?? "",
    category: initial?.category ?? ("web-development" as CategoryId),
    level: initial?.level ?? ("Beginner" as Level),
    price: initial?.price ?? 0,
    description: initial?.description ?? "",
  });
  const [lessons, setLessons] = useState(initial?.lessons ?? [{ title: "Welcome & course overview", duration: 6 }]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.title.trim().length < 5) e.title = "Title needs at least 5 characters.";
    if (f.description.trim().length < 20) e.description = "Write at least 20 characters so learners know what to expect.";
    if (f.price < 0 || f.price > 999) e.price = "Price must be between 0 and 999.";
    if (lessons.length === 0 || lessons.some((l) => !l.title.trim())) e.lessons = "Every lesson needs a title.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const save = (status: CustomCourse["status"]) => {
    if (!validate()) {
      toast("error", "Please fix the highlighted fields");
      return;
    }
    saveCustomCourse({ id: initial?.id, ...f, title: f.title.trim(), description: f.description.trim(), lessons, status });
    if (status === "pending") celebrate();
    toast("success", status === "pending" ? "Submitted for review 🚀" : "Draft saved", f.title);
    onDone();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">{initial ? "Edit course" : "Create a new course"}</h1>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="card space-y-4 p-6">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Course title</span>
            <input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className={input} placeholder="e.g. Python for Young Coders" aria-invalid={!!errors.title} />
            {errors.title && <span className="mt-1 block text-xs text-rose-600">{errors.title}</span>}
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Category</span>
              <select value={f.category} onChange={(e) => setF({ ...f, category: e.target.value as CategoryId })} className={input}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Level</span>
              <select value={f.level} onChange={(e) => setF({ ...f, level: e.target.value as Level })} className={input}>
                {["Beginner", "Intermediate", "Advanced"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Price (USD)</span>
              <input type="number" min={0} max={999} value={f.price} onChange={(e) => setF({ ...f, price: Number(e.target.value) })} className={input} aria-invalid={!!errors.price} />
              {errors.price && <span className="mt-1 block text-xs text-rose-600">{errors.price}</span>}
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Description</span>
            <textarea value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} rows={4} className={input} placeholder="What will learners build or understand by the end?" aria-invalid={!!errors.description} />
            {errors.description && <span className="mt-1 block text-xs text-rose-600">{errors.description}</span>}
          </label>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Lessons</span>
              <button type="button" onClick={() => setLessons([...lessons, { title: "", duration: 10 }])} className={btn.smallGhost}><Plus size={13} /> Add lesson</button>
            </div>
            <ul className="mt-3 space-y-2">
              <AnimatePresence initial={false}>
                {lessons.map((l, i) => (
                  <motion.li key={i} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-2">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-900 dark:text-brand-300">{i + 1}</span>
                    <input value={l.title} onChange={(e) => setLessons(lessons.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} placeholder="Lesson title" className={input + " !py-2.5"} aria-label={`Lesson ${i + 1} title`} />
                    <input type="number" min={1} value={l.duration} onChange={(e) => setLessons(lessons.map((x, j) => (j === i ? { ...x, duration: Number(e.target.value) } : x)))} className={input + " !w-20 !py-2.5"} aria-label={`Lesson ${i + 1} minutes`} />
                    <button type="button" onClick={() => setLessons(lessons.filter((_, j) => j !== i))} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted hover:bg-rose-50 hover:text-rose-600" aria-label={`Remove lesson ${i + 1}`}><X size={16} /></button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            {errors.lessons && <span className="mt-1 block text-xs text-rose-600">{errors.lessons}</span>}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button onClick={() => save("draft")} className={btn.ghost}><Save size={16} /> Save draft</button>
            <button onClick={() => save("pending")} className={btn.primary}><Send size={16} /> Submit for review</button>
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-muted">Live preview</p>
          <motion.div layout className="card overflow-hidden xl:sticky xl:top-24">
            <CourseArt category={f.category} seed={f.title || "preview"} className="block aspect-[16/10] w-full" />
            <div className="p-5">
              <p className="text-xs font-semibold" style={{ color: categories.find((c) => c.id === f.category)?.color }}>{categories.find((c) => c.id === f.category)?.emoji} {categories.find((c) => c.id === f.category)?.name}</p>
              <p className="mt-1 font-display text-lg font-semibold">{f.title || "Your course title"}</p>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{f.description || "Your description appears here."}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                <span className="font-display text-2xl font-semibold">{f.price ? `$${f.price}` : "Free"}</span>
                <span className="text-xs text-muted">{lessons.length} lessons · {lessons.reduce((a, l) => a + (l.duration || 0), 0)} min</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Students() {
  const [q, setQ] = useState("");
  const list = demoStudents.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Enrolled students</h1>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students…" className={input + " !w-64 !rounded-full"} aria-label="Search students" />
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <tr><th className="p-4">Student</th><th className="p-4">Course</th><th className="p-4">Progress</th><th className="p-4">Last active</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((s, i) => (
              <motion.tr key={s.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className="hover:bg-surface-2">
                <td className="p-4"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-surface-3 text-lg">{s.avatar}</span><span className="font-semibold">{s.name}</span> {s.country}</span></td>
                <td className="p-4 text-muted">{courses[i % 3].title.split(":")[0]}</td>
                <td className="p-4"><div className="flex items-center gap-2"><div className="w-28"><ProgressBar value={s.progress} /></div><span className="text-xs font-semibold">{s.progress}%</span></div></td>
                <td className="p-4 text-muted">{s.last}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Feedback() {
  const { own } = useMine();
  const { state } = useStore();
  const all = own.flatMap((c) => [...(state.reviews[c.slug] ?? []), ...c.reviews].map((r) => ({ ...r, course: c.title })));
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Student feedback</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {all.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="card p-5">
            <div className="flex items-center justify-between"><p className="font-semibold">{r.name}</p><Stars value={r.rating} /></div>
            <p className="mt-1 text-xs text-brand-700 dark:text-brand-400">{r.course}</p>
            <p className="mt-3 text-sm text-ink-soft">“{r.text}”</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Revenue() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Revenue overview</h1>
        <Pill className="bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">Demo data</Pill>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<DollarSign size={20} />} tint="bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300" value="$18,420" label="This year" />
        <StatCard icon={<TrendingUp size={20} />} tint="bg-gold-100 text-gold-700 dark:bg-gold-500/15 dark:text-gold-400" value="$2,960" label="This month" sub="+8.4%" delay={0.05} />
        <StatCard icon={<BarChart3 size={20} />} tint="bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300" value="$1,140" label="Pending payout" delay={0.1} />
        <StatCard icon={<Users size={20} />} tint="bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" value="$7.40" label="Avg. per student" delay={0.15} />
      </div>
      <section className="card p-6">
        <h2 className="font-display text-xl font-semibold">Monthly earnings</h2>
        <div className="mt-6"><BarChart unit="" color="#d4a940" height={220} data={[{ label: "Jun", value: 1820 }, { label: "Jul", value: 2140 }, { label: "Aug", value: 1960 }, { label: "Sep", value: 2480 }, { label: "Oct", value: 2730 }, { label: "Nov", value: 2960 }]} /></div>
      </section>
      <p className="text-center text-xs text-muted">All revenue figures are demo data for this portfolio project.</p>
    </div>
  );
}
