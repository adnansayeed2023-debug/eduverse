"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  BookOpen, CheckCircle2, ClipboardCheck, DollarSign, Eye, EyeOff, FileEdit, FolderTree, GraduationCap, LayoutDashboard, Search, Shield, UserCog, Users, XCircle,
} from "lucide-react";
import AuthGate from "@/components/AuthGate";
import DashShell, { StatCard, useTab } from "@/components/DashShell";
import { AreaChart, BarChart, Donut } from "@/components/Charts";
import { CourseArt } from "@/components/Art";
import { btn, input, Pill, Stars } from "@/components/ui";
import { categories, courses, getInstructor, allLessons } from "@/lib/data";
import { useStore, type Role } from "@/lib/store";

const tabs = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { id: "users", label: "Users", icon: <Users size={18} /> },
  { id: "courses", label: "Courses", icon: <BookOpen size={18} /> },
  { id: "submissions", label: "Submissions", icon: <ClipboardCheck size={18} /> },
  { id: "categories", label: "Categories", icon: <FolderTree size={18} /> },
  { id: "content", label: "Site content", icon: <FileEdit size={18} /> },
];

export default function AdminDashboard() {
  return (
    <AuthGate roles={["admin"]}>
      <Inner />
    </AuthGate>
  );
}

function Inner() {
  const [tab, setTab] = useTab(tabs, "/admin");
  const { state } = useStore();
  const pending = state.customCourses.filter((c) => c.status === "pending").length;
  return (
    <DashShell
      tabs={tabs.map((t) => (t.id === "submissions" && pending ? { ...t, label: `Submissions (${pending})` } : t))}
      current={tab}
      onTab={setTab}
      title="Admin"
      badge={<p className="mt-2 flex items-center gap-2 font-display text-xl font-semibold"><Shield size={20} className="text-gold-400" /> Control center</p>}
    >
      {tab === "overview" && <Overview />}
      {tab === "users" && <UsersTab />}
      {tab === "courses" && <CoursesTab />}
      {tab === "submissions" && <Submissions />}
      {tab === "categories" && <CategoriesTab />}
      {tab === "content" && <ContentTab />}
    </DashShell>
  );
}

function Overview() {
  const { state } = useStore();
  const students = 248_310 + state.accounts.filter((a) => a.role === "student").length;
  const instructorsCount = 412 + state.accounts.filter((a) => a.role === "instructor").length;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Platform overview</h1>
        <p className="text-muted">Live demo metrics for EDUVERSE.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<Users size={20} />} tint="bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300" value={students.toLocaleString()} label="Total students" sub="+3,240 this week" />
        <StatCard icon={<GraduationCap size={20} />} tint="bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300" value={instructorsCount} label="Instructors" delay={0.05} />
        <StatCard icon={<BookOpen size={20} />} tint="bg-gold-100 text-gold-700 dark:bg-gold-500/15 dark:text-gold-400" value={courses.length + state.customCourses.filter((c) => c.status === "published").length} label="Published courses" delay={0.1} />
        <StatCard icon={<DollarSign size={20} />} tint="bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" value="$184.2k" label="Revenue (demo, YTD)" sub="+14% vs last year" delay={0.15} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="card p-6">
          <h2 className="font-display text-xl font-semibold">Revenue & subscriptions</h2>
          <div className="mt-4">
            <AreaChart labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]} series={[{ name: "Revenue ($k)", color: "#10b981", values: [21, 24, 27, 30, 36, 41] }, { name: "New Pro members (k)", color: "#d4a940", values: [6, 8, 9, 12, 14, 18] }]} />
          </div>
        </section>
        <section className="card p-6">
          <h2 className="font-display text-xl font-semibold">Learners by category</h2>
          <div className="mt-6">
            <Donut size={140} parts={categories.slice(0, 5).map((c, i) => ({ label: c.short, value: [28, 22, 14, 18, 18][i], color: c.color }))} />
          </div>
        </section>
      </div>
      <section className="card p-6">
        <h2 className="font-display text-xl font-semibold">New sign-ups this week</h2>
        <div className="mt-6"><BarChart data={[{ label: "Mon", value: 410 }, { label: "Tue", value: 520 }, { label: "Wed", value: 480 }, { label: "Thu", value: 610 }, { label: "Fri", value: 560 }, { label: "Sat", value: 720 }, { label: "Sun", value: 640 }]} color="#6366f1" /></div>
      </section>
    </div>
  );
}

function UsersTab() {
  const { state, setAccountStatus, setAccountRole, toast, user } = useStore();
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"" | Role>("");
  const list = state.accounts.filter((a) => (!role || a.role === role) && (a.name + a.email).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Manage users</h1>
      <div className="flex flex-wrap gap-3">
        <label className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" className={input + " !rounded-full pl-10"} aria-label="Search users" />
        </label>
        <select value={role} onChange={(e) => setRole(e.target.value as Role | "")} className={input + " !w-auto !rounded-full"} aria-label="Filter by role">
          <option value="">All roles</option>
          <option value="student">Students</option>
          <option value="instructor">Instructors</option>
          <option value="admin">Admins</option>
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <tr><th className="p-4">User</th><th className="p-4">Role</th><th className="p-4">Joined</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((a, i) => (
              <motion.tr key={a.email} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="hover:bg-surface-2">
                <td className="p-4"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-surface-3 text-lg">{a.avatar ?? "🙂"}</span><span><span className="block font-semibold">{a.name}</span><span className="text-xs text-muted">{a.email}</span></span></span></td>
                <td className="p-4">
                  <select
                    value={a.role}
                    disabled={a.email === user?.email}
                    onChange={(e) => { setAccountRole(a.email, e.target.value as Role); toast("success", "Role updated", `${a.name} is now ${e.target.value === "admin" ? "an" : "a"} ${e.target.value}.`); }}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                    aria-label={`Role for ${a.name}`}
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-4 text-muted">{new Date(a.joined).toLocaleDateString("en-US", { dateStyle: "medium" })}</td>
                <td className="p-4"><Pill className={a.status === "active" ? "bg-brand-100 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300" : "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"}>{a.status}</Pill></td>
                <td className="p-4 text-right">
                  <button
                    disabled={a.email === user?.email}
                    onClick={() => { const s = a.status === "active" ? "suspended" : "active"; setAccountStatus(a.email, s); toast(s === "active" ? "success" : "info", s === "active" ? "User reactivated" : "User suspended", a.name); }}
                    className={btn.smallGhost + " disabled:opacity-40"}
                  >
                    <UserCog size={13} /> {a.status === "active" ? "Suspend" : "Activate"}
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="p-6 text-center text-sm text-muted">No users match your search.</p>}
      </div>
    </div>
  );
}

function CoursesTab() {
  const { state } = useStore();
  const [q, setQ] = useState("");
  const list = courses.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));
  const published = state.customCourses.filter((c) => c.status === "published");
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Manage courses</h1>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses" className={input + " !w-64 !rounded-full"} aria-label="Search courses" />
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <tr><th className="p-4">Course</th><th className="p-4">Instructor</th><th className="p-4">Students</th><th className="p-4">Rating</th><th className="p-4">Price</th><th className="p-4" /></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {published.map((c) => (
              <tr key={c.id} className="bg-brand-50/50 dark:bg-brand-900/20">
                <td className="p-4"><span className="flex items-center gap-3"><CourseArt category={c.category} seed={c.id} className="h-10 w-14 rounded-lg" /><span className="font-semibold">{c.title} <Pill className="ml-1 bg-gold-100 text-gold-700">New</Pill></span></span></td>
                <td className="p-4 text-muted">{c.author}</td>
                <td className="p-4">0</td>
                <td className="p-4 text-muted">—</td>
                <td className="p-4">{c.price ? `$${c.price}` : "Free"}</td>
                <td className="p-4" />
              </tr>
            ))}
            {list.map((c) => (
              <tr key={c.slug} className="hover:bg-surface-2">
                <td className="p-4"><span className="flex items-center gap-3"><CourseArt category={c.category} seed={c.slug} className="h-10 w-14 rounded-lg" /><span><span className="block font-semibold">{c.title}</span><span className="text-xs text-muted">{allLessons(c).length} lessons · {c.level}</span></span></span></td>
                <td className="p-4 text-muted">{getInstructor(c.instructorId).name}</td>
                <td className="p-4">{c.students.toLocaleString()}</td>
                <td className="p-4"><span className="flex items-center gap-1"><Stars value={c.rating} size={11} /> {c.rating}</span></td>
                <td className="p-4">{c.price ? `$${c.price}` : "Free"}</td>
                <td className="p-4 text-right"><Link href={`/courses/${c.slug}`} className={btn.smallGhost}><Eye size={13} /> View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Submissions() {
  const { state, setCourseStatus, toast, celebrate } = useStore();
  const list = state.customCourses.filter((c) => c.status !== "draft");
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Course submissions</h1>
      {list.length === 0 && <p className="card p-8 text-center text-muted">No submissions to review.</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((c, i) => (
          <motion.div key={c.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card overflow-hidden">
            <CourseArt category={c.category} seed={c.id} className="block aspect-[16/6] w-full" />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">{c.title}</p>
                  <p className="text-xs text-muted">by {c.author} · {categories.find((x) => x.id === c.category)?.name} · {c.level} · {c.price ? `$${c.price}` : "Free"}</p>
                </div>
                <Pill className={c.status === "pending" ? "bg-amber-100 text-amber-800" : c.status === "published" ? "bg-brand-100 text-brand-800" : "bg-rose-100 text-rose-700"}>{c.status === "pending" ? "Needs review" : c.status}</Pill>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{c.description}</p>
              <p className="mt-2 text-xs text-muted">{c.lessons.length} lessons: {c.lessons.map((l) => l.title).join(", ")}</p>
              {c.status === "pending" && (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => { setCourseStatus(c.id, "published"); celebrate(); toast("success", "Course approved ✅", c.title); }} className={btn.small}><CheckCircle2 size={14} /> Approve</button>
                  <button onClick={() => { setCourseStatus(c.id, "rejected"); toast("info", "Course sent back", "The instructor will see it as rejected."); }} className={btn.smallGhost + " !text-rose-600"}><XCircle size={14} /> Reject</button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CategoriesTab() {
  const { state, toggleCategory, toast } = useStore();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Manage categories</h1>
      <p className="text-muted">Hidden categories disappear from the public catalog and filters.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => {
          const hidden = state.hiddenCategories.includes(c.id);
          return (
            <motion.div key={c.id} layout className={`card flex items-center gap-4 p-5 transition ${hidden ? "opacity-60" : ""}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl text-2xl" style={{ background: c.accent + "88" }}>{c.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{c.name}</p>
                <p className="text-xs text-muted">{courses.filter((x) => x.category === c.id).length} courses</p>
              </div>
              <button onClick={() => { toggleCategory(c.id); toast("success", hidden ? "Category visible" : "Category hidden", c.name); }} className={btn.smallGhost} aria-pressed={!hidden}>
                {hidden ? <EyeOff size={13} /> : <Eye size={13} />} {hidden ? "Hidden" : "Visible"}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ContentTab() {
  const { state, updateSite, toast } = useStore();
  const [a, setA] = useState(state.site.announcement);
  const [h, setH] = useState(state.site.heroHeadline);
  const [err, setErr] = useState("");
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (h.trim().split(" ").length < 2) {
      setErr("Headline needs at least two words.");
      return;
    }
    setErr("");
    updateSite({ announcement: a.trim(), heroHeadline: h.trim() });
    toast("success", "Website content published", "Changes are live on the home page.");
  };
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-semibold">Website content</h1>
      <form onSubmit={save} className="card space-y-4 p-6">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Announcement bar</span>
          <input value={a} onChange={(e) => setA(e.target.value)} className={input} />
          <span className="mt-1 block text-xs text-muted">Leave empty to hide the bar.</span>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Home hero headline</span>
          <input value={h} onChange={(e) => setH(e.target.value)} className={input} aria-invalid={!!err} />
          {err && <span className="mt-1 block text-xs text-rose-600">{err}</span>}
        </label>
        <div className="rounded-2xl border border-dashed border-line p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">Preview</p>
          {a && <p className="mt-3 rounded-xl bg-brand-700 px-4 py-2 text-center text-xs text-white">{a}</p>}
          <p className="mt-4 font-display text-3xl font-semibold">{h}</p>
        </div>
        <div className="flex gap-3">
          <button className={btn.primary}>Publish changes</button>
          <Link href="/" className={btn.ghost}>View home page</Link>
        </div>
      </form>
    </div>
  );
}
