"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { allLessons, courses as baseCourses, getCourse, type CategoryId, type Level, type Review } from "./data";

export type Role = "student" | "instructor" | "admin";

export interface Account {
  name: string;
  email: string;
  password: string; // demo only: stored locally in this browser
  role: Role;
  joined: string;
  status: "active" | "suspended";
  bio?: string;
  avatar?: string; // emoji
}

export interface Enrollment {
  enrolledAt: string;
  completed: string[];
  lastLesson?: string;
  completedAt?: string;
}

export interface Activity {
  id: string;
  text: string;
  at: string;
  kind: "enroll" | "lesson" | "quiz" | "cert" | "review" | "course" | "badge" | "login";
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
}

export interface UserData {
  enrollments: Record<string, Enrollment>;
  wishlist: string[];
  notes: Record<string, string>;
  quizScores: Record<string, number>;
  xp: number;
  streak: number;
  lastActive: string;
  activity: Activity[];
  notifications: Notification[];
  prefs: { emailNotifs: boolean; autoplay: boolean; kidMode: boolean };
}

export interface CustomCourse {
  id: string;
  title: string;
  category: CategoryId;
  level: Level;
  price: number;
  description: string;
  lessons: { title: string; duration: number }[];
  status: "draft" | "pending" | "published" | "rejected";
  author: string;
  authorEmail: string;
  createdAt: string;
}

interface AppState {
  accounts: Account[];
  session: string | null; // email
  data: Record<string, UserData>;
  reviews: Record<string, Review[]>;
  customCourses: CustomCourse[];
  hiddenCategories: CategoryId[];
  site: { announcement: string; heroHeadline: string };
  theme: "light" | "dark";
}

const KEY = "eduverse-state-v1";
const now = () => new Date().toISOString();
const daysAgo = (d: number, h = 0) => new Date(Date.now() - d * 86400000 - h * 3600000).toISOString();
const uid = () => Math.random().toString(36).slice(2, 10);

export const DEMO = {
  student: { email: "student@eduverse.demo", password: "demo1234" },
  instructor: { email: "instructor@eduverse.demo", password: "demo1234" },
  admin: { email: "admin@eduverse.demo", password: "demo1234" },
};

function emptyData(): UserData {
  return {
    enrollments: {},
    wishlist: [],
    notes: {},
    quizScores: {},
    xp: 0,
    streak: 1,
    lastActive: now(),
    activity: [],
    notifications: [
      { id: uid(), title: "Welcome to EDUVERSE! 🎉", body: "Pick a course, earn XP and collect badges as you learn.", at: now(), read: false },
    ],
    prefs: { emailNotifs: true, autoplay: true, kidMode: false },
  };
}

function lessonIds(slug: string, n: number) {
  const c = getCourse(slug)!;
  return allLessons(c).slice(0, n).map((l) => l.id);
}

function seedStudent(): UserData {
  const d = emptyData();
  const fullJs = allLessons(getCourse("javascript-for-teens")!).map((l) => l.id);
  d.enrollments = {
    "machine-learning-python": { enrolledAt: daysAgo(21), completed: lessonIds("machine-learning-python", 9), lastLesson: lessonIds("machine-learning-python", 10)[9] },
    "brand-identity-masterclass": { enrolledAt: daysAgo(14), completed: lessonIds("brand-identity-masterclass", 4), lastLesson: lessonIds("brand-identity-masterclass", 5)[4] },
    "conversational-arabic-30-days": { enrolledAt: daysAgo(9), completed: lessonIds("conversational-arabic-30-days", 2) },
    "javascript-for-teens": { enrolledAt: daysAgo(40), completed: fullJs, completedAt: daysAgo(6) },
  };
  d.wishlist = ["full-stack-nextjs", "digital-marketing-strategy"];
  d.quizScores = { "ml1-quiz": 100, "js1-quiz": 75, "js3-quiz": 100 };
  d.xp = 1460;
  d.streak = 6;
  d.activity = [
    { id: uid(), text: "Completed “Decision trees and forests” in Machine Learning Foundations", at: daysAgo(0, 3), kind: "lesson" },
    { id: uid(), text: "Scored 100% on the Data First checkpoint quiz", at: daysAgo(1, 2), kind: "quiz" },
    { id: uid(), text: "Earned the “Course Champion” badge", at: daysAgo(6), kind: "badge" },
    { id: uid(), text: "Generated a certificate for JavaScript Essentials for Teens", at: daysAgo(6), kind: "cert" },
    { id: uid(), text: "Enrolled in Conversational Arabic in 30 Days", at: daysAgo(9), kind: "enroll" },
  ];
  d.notifications = [
    { id: uid(), title: "Live Q&A tomorrow at 7 PM", body: "Dr. Amira Hassan is answering neural network questions.", at: daysAgo(0, 1), read: false },
    { id: uid(), title: "You're on a 6-day streak 🔥", body: "Learn today to keep your streak alive.", at: daysAgo(0, 5), read: false },
    { id: uid(), title: "New course: Young Entrepreneurs Lab", body: "Turn a big idea into a mini business.", at: daysAgo(2), read: true },
  ];
  return d;
}

function initialState(): AppState {
  return {
    accounts: [
      { name: "Aisha Rahman", email: DEMO.student.email, password: DEMO.student.password, role: "student", joined: daysAgo(60), status: "active", bio: "Second-year CS student who loves AI and design.", avatar: "🦊" },
      { name: "Daniel Okafor", email: DEMO.instructor.email, password: DEMO.instructor.password, role: "instructor", joined: daysAgo(400), status: "active", bio: "Senior Full-Stack Engineer and EDUVERSE instructor.", avatar: "🦉" },
      { name: "Admin Team", email: DEMO.admin.email, password: DEMO.admin.password, role: "admin", joined: daysAgo(500), status: "active", avatar: "🛡️" },
      { name: "Omar Farouk", email: "omar.f@example.com", password: "x", role: "student", joined: daysAgo(12), status: "active", avatar: "🐯" },
      { name: "Chloe Bennett", email: "chloe.b@example.com", password: "x", role: "student", joined: daysAgo(33), status: "active", avatar: "🐼" },
      { name: "Sofia Martínez", email: "sofia.m@example.com", password: "x", role: "instructor", joined: daysAgo(300), status: "active", avatar: "🎨" },
      { name: "Leo Zhang", email: "leo.z@example.com", password: "x", role: "student", joined: daysAgo(4), status: "suspended", avatar: "🐸" },
    ],
    session: null,
    data: { [DEMO.student.email]: seedStudent() },
    reviews: {},
    customCourses: [
      { id: "cc-1", title: "TypeScript Deep Dive", category: "web-development", level: "Advanced", price: 59, description: "Generics, utility types and type-safe APIs.", lessons: [{ title: "Generics", duration: 14 }, { title: "Utility types", duration: 12 }], status: "pending", author: "Daniel Okafor", authorEmail: DEMO.instructor.email, createdAt: daysAgo(3) },
      { id: "cc-2", title: "Kids Animation Studio", category: "graphic-design", level: "Beginner", price: 0, description: "Make a bouncing ball and a flip-book animation.", lessons: [{ title: "What is animation?", duration: 8 }], status: "pending", author: "Sofia Martínez", authorEmail: "sofia.m@example.com", createdAt: daysAgo(1) },
    ],
    hiddenCategories: [],
    site: { announcement: "🎉 Winter Learning Fest: Scholar Pro is free for 7 days. Earn double XP this week!", heroHeadline: "Unlock Your Potential Through Learning" },
    theme: "light",
  };
}

export const levelFromXp = (xp: number) => Math.floor(xp / 250) + 1;

export interface Badge { id: string; name: string; emoji: string; desc: string; earned: boolean }

export function computeBadges(d: UserData): Badge[] {
  const lessons = Object.values(d.enrollments).reduce((a, e) => a + e.completed.length, 0);
  const done = Object.values(d.enrollments).filter((e) => e.completedAt).length;
  const cats = new Set(Object.keys(d.enrollments).map((s) => getCourse(s)?.category));
  const perfect = Object.values(d.quizScores).some((s) => s === 100);
  return [
    { id: "first", name: "First Steps", emoji: "👣", desc: "Complete your first lesson", earned: lessons >= 1 },
    { id: "quiz", name: "Quiz Whiz", emoji: "🧠", desc: "Score 100% on a quiz", earned: perfect },
    { id: "bookworm", name: "Bookworm", emoji: "📚", desc: "Complete 10 lessons", earned: lessons >= 10 },
    { id: "champion", name: "Course Champion", emoji: "🏆", desc: "Finish a whole course", earned: done >= 1 },
    { id: "streak", name: "Streak Star", emoji: "🔥", desc: "Keep a 5-day streak", earned: d.streak >= 5 },
    { id: "explorer", name: "World Explorer", emoji: "🧭", desc: "Learn in 3 categories", earned: cats.size >= 3 },
    { id: "scholar", name: "Super Scholar", emoji: "🎓", desc: "Reach level 10", earned: levelFromXp(d.xp) >= 10 },
    { id: "wish", name: "Dream Big", emoji: "💫", desc: "Wishlist 3 courses", earned: d.wishlist.length >= 3 },
  ];
}

/* ---------------- Toasts & confetti ---------------- */
export type ToastKind = "success" | "error" | "info" | "xp";
interface Toast { id: string; kind: ToastKind; title: string; body?: string }

interface Ctx {
  ready: boolean;
  state: AppState;
  user: Account | null;
  data: UserData | null;
  toasts: Toast[];
  confetti: number;
  toast: (kind: ToastKind, title: string, body?: string) => void;
  dismissToast: (id: string) => void;
  celebrate: () => void;
  login: (email: string, password: string) => { ok: boolean; error?: string; role?: Role };
  register: (a: { name: string; email: string; password: string; role: Role }) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (p: Partial<Pick<Account, "name" | "bio" | "avatar">>) => void;
  updatePrefs: (p: Partial<UserData["prefs"]>) => void;
  toggleTheme: () => void;
  enroll: (slug: string) => void;
  isEnrolled: (slug: string) => boolean;
  toggleWishlist: (slug: string) => void;
  completeLesson: (slug: string, lessonId: string) => void;
  setLastLesson: (slug: string, lessonId: string) => void;
  saveNote: (key: string, text: string) => void;
  saveQuiz: (key: string, score: number) => void;
  addReview: (slug: string, rating: number, text: string) => void;
  markNotificationsRead: () => void;
  saveCustomCourse: (c: Omit<CustomCourse, "id" | "author" | "authorEmail" | "createdAt"> & { id?: string }) => void;
  deleteCustomCourse: (id: string) => void;
  setCourseStatus: (id: string, status: CustomCourse["status"]) => void;
  setAccountStatus: (email: string, status: Account["status"]) => void;
  setAccountRole: (email: string, role: Role) => void;
  toggleCategory: (id: CategoryId) => void;
  updateSite: (s: Partial<AppState["site"]>) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confetti, setConfetti] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        setState({ ...initialState(), ...parsed });
      } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
        setState((s) => ({ ...s, theme: "dark" }));
      }
    } catch {
      /* ignore corrupt storage */
    }
    loaded.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage may be unavailable */
    }
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state]);

  const toast = useCallback((kind: ToastKind, title: string, body?: string) => {
    const id = uid();
    setToasts((t) => [...t.slice(-3), { id, kind, title, body }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  const dismissToast = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const celebrate = useCallback(() => setConfetti((c) => c + 1), []);

  const user = state.session ? state.accounts.find((a) => a.email === state.session) ?? null : null;
  const data = user ? state.data[user.email] ?? null : null;

  const mutateData = useCallback((fn: (d: UserData) => UserData) => {
    setState((s) => {
      if (!s.session) return s;
      const current = s.data[s.session] ?? emptyData();
      return { ...s, data: { ...s.data, [s.session]: fn(current) } };
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const addActivity = (d: UserData, text: string, kind: Activity["kind"]): UserData => ({
      ...d,
      activity: [{ id: uid(), text, at: now(), kind }, ...d.activity].slice(0, 30),
    });

    return {
      ready, state, user, data, toasts, confetti, toast, dismissToast, celebrate,
      login: (email, password) => {
        const acc = state.accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
        if (!acc || acc.password !== password) return { ok: false, error: "Email or password is incorrect." };
        if (acc.status === "suspended") return { ok: false, error: "This account is suspended. Contact support." };
        setState((s) => {
          const existing = s.data[acc.email] ?? emptyData();
          const last = new Date(existing.lastActive).toDateString();
          const today = new Date().toDateString();
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          const streak = last === today ? existing.streak : last === yesterday ? existing.streak + 1 : existing.streak;
          return { ...s, session: acc.email, data: { ...s.data, [acc.email]: { ...existing, streak, lastActive: now() } } };
        });
        return { ok: true, role: acc.role };
      },
      register: ({ name, email, password, role }) => {
        if (state.accounts.some((a) => a.email.toLowerCase() === email.toLowerCase()))
          return { ok: false, error: "An account with this email already exists." };
        const acc: Account = { name, email, password, role, joined: now(), status: "active", avatar: role === "instructor" ? "🦉" : "🐣" };
        setState((s) => ({ ...s, accounts: [...s.accounts, acc], session: email, data: { ...s.data, [email]: emptyData() } }));
        return { ok: true };
      },
      logout: () => setState((s) => ({ ...s, session: null })),
      updateProfile: (p) => setState((s) => ({ ...s, accounts: s.accounts.map((a) => (a.email === s.session ? { ...a, ...p } : a)) })),
      updatePrefs: (p) => mutateData((d) => ({ ...d, prefs: { ...d.prefs, ...p } })),
      toggleTheme: () => setState((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" })),
      enroll: (slug) => {
        const c = getCourse(slug);
        mutateData((d) => {
          if (d.enrollments[slug]) return d;
          const nd = { ...d, xp: d.xp + 10, enrollments: { ...d.enrollments, [slug]: { enrolledAt: now(), completed: [] } } };
          return addActivity(nd, `Enrolled in ${c?.title ?? slug}`, "enroll");
        });
      },
      isEnrolled: (slug) => !!data?.enrollments[slug],
      toggleWishlist: (slug) =>
        mutateData((d) => ({ ...d, wishlist: d.wishlist.includes(slug) ? d.wishlist.filter((s) => s !== slug) : [...d.wishlist, slug] })),
      completeLesson: (slug, lessonId) => {
        const c = getCourse(slug);
        if (!c) return;
        const total = allLessons(c).length;
        mutateData((d) => {
          const e = d.enrollments[slug];
          if (!e || e.completed.includes(lessonId)) return d;
          const completed = [...e.completed, lessonId];
          const finished = completed.length >= total;
          const lesson = allLessons(c).find((l) => l.id === lessonId);
          let nd: UserData = {
            ...d,
            xp: d.xp + 20 + (finished ? 200 : 0),
            enrollments: { ...d.enrollments, [slug]: { ...e, completed, lastLesson: lessonId, completedAt: finished ? now() : e.completedAt } },
          };
          nd = addActivity(nd, `Completed “${lesson?.title}” in ${c.title}`, "lesson");
          if (finished) {
            nd = addActivity(nd, `Finished the whole course: ${c.title} 🏆`, "course");
            nd.notifications = [{ id: uid(), title: "Certificate unlocked 🎓", body: `You completed ${c.title}. Generate your certificate from the dashboard.`, at: now(), read: false }, ...nd.notifications];
          }
          return nd;
        });
      },
      setLastLesson: (slug, lessonId) =>
        mutateData((d) => (d.enrollments[slug] ? { ...d, enrollments: { ...d.enrollments, [slug]: { ...d.enrollments[slug], lastLesson: lessonId } } } : d)),
      saveNote: (key, text) => mutateData((d) => ({ ...d, notes: { ...d.notes, [key]: text } })),
      saveQuiz: (key, score) =>
        mutateData((d) => {
          const prev = d.quizScores[key] ?? -1;
          const bonus = score > prev ? Math.round(score / 2) : 0;
          return addActivity({ ...d, xp: d.xp + bonus, quizScores: { ...d.quizScores, [key]: Math.max(score, prev) } }, `Scored ${score}% on a checkpoint quiz`, "quiz");
        }),
      addReview: (slug, rating, text) => {
        if (!user) return;
        setState((s) => ({
          ...s,
          reviews: { ...s.reviews, [slug]: [{ name: user.name, rating, text, date: now().slice(0, 10) }, ...(s.reviews[slug] ?? [])] },
        }));
        mutateData((d) => addActivity({ ...d, xp: d.xp + 15 }, `Reviewed ${getCourse(slug)?.title}`, "review"));
      },
      markNotificationsRead: () => mutateData((d) => ({ ...d, notifications: d.notifications.map((n) => ({ ...n, read: true })) })),
      saveCustomCourse: (c) => {
        if (!user) return;
        setState((s) => {
          if (c.id && s.customCourses.some((x) => x.id === c.id)) {
            return { ...s, customCourses: s.customCourses.map((x) => (x.id === c.id ? { ...x, ...c, id: x.id } : x)) };
          }
          return { ...s, customCourses: [{ ...c, id: `cc-${uid()}`, author: user.name, authorEmail: user.email, createdAt: now() }, ...s.customCourses] };
        });
      },
      deleteCustomCourse: (id) => setState((s) => ({ ...s, customCourses: s.customCourses.filter((x) => x.id !== id) })),
      setCourseStatus: (id, status) => setState((s) => ({ ...s, customCourses: s.customCourses.map((x) => (x.id === id ? { ...x, status } : x)) })),
      setAccountStatus: (email, status) => setState((s) => ({ ...s, accounts: s.accounts.map((a) => (a.email === email ? { ...a, status } : a)) })),
      setAccountRole: (email, role) => setState((s) => ({ ...s, accounts: s.accounts.map((a) => (a.email === email ? { ...a, role } : a)) })),
      toggleCategory: (id) =>
        setState((s) => ({ ...s, hiddenCategories: s.hiddenCategories.includes(id) ? s.hiddenCategories.filter((x) => x !== id) : [...s.hiddenCategories, id] })),
      updateSite: (p) => setState((s) => ({ ...s, site: { ...s.site, ...p } })),
      resetDemo: () => {
        const theme = state.theme;
        setState({ ...initialState(), theme });
      },
    };
  }, [ready, state, user, data, toasts, confetti, toast, dismissToast, celebrate, mutateData]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function useProgress(slug: string) {
  const { data } = useStore();
  const c = getCourse(slug);
  const e = data?.enrollments[slug];
  const total = c ? allLessons(c).length : 0;
  const done = e?.completed.length ?? 0;
  return { enrolled: !!e, done, total, pct: total ? Math.round((done / total) * 100) : 0, enrollment: e };
}

export { baseCourses };
