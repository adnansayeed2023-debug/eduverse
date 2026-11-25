"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { ArrowLeft, Printer, Share2 } from "lucide-react";
import AuthGate from "@/components/AuthGate";
import { Logo } from "@/components/Art";
import { btn } from "@/components/ui";
import { allLessons, courseMinutes, formatDuration, getCourse, getInstructor } from "@/lib/data";
import { useProgress, useStore } from "@/lib/store";

export default function CertificateView({ slug }: { slug: string }) {
  return (
    <AuthGate>
      <Inner slug={slug} />
    </AuthGate>
  );
}

function Inner({ slug }: { slug: string }) {
  const course = getCourse(slug)!;
  const ins = getInstructor(course.instructorId);
  const { user, toast, celebrate } = useStore();
  const { pct, enrollment } = useProgress(slug);
  const done = pct === 100;
  useEffect(() => {
    if (done) celebrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-6xl">🔒</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">Certificate locked</h1>
        <p className="mt-2 text-muted">Complete all {allLessons(course).length} lessons of {course.title} to unlock it. You're {pct}% of the way there!</p>
        <Link href={`/learn/${slug}`} className={btn.primary + " mt-6"}>Keep learning</Link>
      </div>
    );
  }
  const date = new Date(enrollment?.completedAt ?? Date.now());
  const certId = `EDV-${slug.slice(0, 4).toUpperCase()}-${date.getTime().toString(36).toUpperCase().slice(-6)}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/dashboard?tab=certificates" className="inline-flex items-center gap-1 text-sm text-muted hover:text-brand-600"><ArrowLeft size={14} /> My certificates</Link>
        <div className="flex gap-2">
          <button onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); toast("success", "Certificate link copied"); } catch { toast("error", "Couldn't copy link"); } }} className={btn.ghost}><Share2 size={16} /> Share</button>
          <button onClick={() => window.print()} className={btn.primary}><Printer size={16} /> Print / Save PDF</button>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.92, rotateX: 12 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-[1.5rem] bg-white p-3 text-slate-900 shadow-2xl sm:p-4">
        <div className="relative rounded-[1.1rem] border-[3px] border-gold-500 p-6 sm:p-12" style={{ background: "radial-gradient(circle at 10% 10%, #ecfdf5, transparent 40%), radial-gradient(circle at 90% 90%, #fbf3dc, transparent 40%), #fff" }}>
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-gold-200" />
          <div className="relative flex items-start justify-between">
            <Logo />
            <p className="text-right text-[11px] text-slate-500">Certificate ID<br /><b className="font-mono text-slate-700">{certId}</b></p>
          </div>
          <div className="relative mt-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-gold-700">Certificate of Completion</p>
            <p className="mt-6 text-sm text-slate-500">This certifies that</p>
            <p className="mt-2 font-display text-4xl font-semibold text-brand-800 sm:text-6xl">{user?.name}</p>
            <div className="mx-auto mt-3 h-px w-2/3 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <p className="mt-5 text-sm text-slate-500">has successfully completed the course</p>
            <p className="mx-auto mt-2 max-w-2xl font-display text-2xl font-semibold sm:text-3xl">{course.title}</p>
            <p className="mt-3 text-sm text-slate-500">{allLessons(course).length} lessons · {formatDuration(courseMinutes(course))} · {course.level}</p>
          </div>
          <div className="relative mt-12 grid grid-cols-3 items-end gap-4 text-center text-xs text-slate-500">
            <div>
              <p className="font-display text-lg italic text-slate-700" style={{ fontFamily: "cursive" }}>{ins.name.replace(/^(Dr\.|Ustadh) /, "")}</p>
              <div className="mx-auto mt-1 h-px w-full max-w-[160px] bg-slate-300" />
              <p className="mt-1">{ins.name}, Instructor</p>
            </div>
            <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.6, type: "spring" }} className="mx-auto">
              <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-label="Gold seal">
                {Array.from({ length: 24 }).map((_, i) => (
                  <circle key={i} cx={60 + 52 * Math.cos((i * Math.PI) / 12)} cy={60 + 52 * Math.sin((i * Math.PI) / 12)} r="8" fill="#d4a940" />
                ))}
                <circle cx="60" cy="60" r="50" fill="#d4a940" />
                <circle cx="60" cy="60" r="42" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="60" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">EDUVERSE</text>
                <text x="60" y="72" textAnchor="middle" fontSize="18" fill="#fff">★</text>
                <text x="60" y="86" textAnchor="middle" fontSize="7" fill="#fff">VERIFIED</text>
              </svg>
            </motion.div>
            <div>
              <p className="font-semibold text-slate-700">{date.toLocaleDateString("en-US", { dateStyle: "long" })}</p>
              <div className="mx-auto mt-1 h-px w-full max-w-[160px] bg-slate-300" />
              <p className="mt-1">Date of completion</p>
            </div>
          </div>
          <p className="relative mt-8 text-center text-[10px] text-slate-400">Demo certificate generated for a portfolio project. Not an accredited qualification.</p>
        </div>
      </motion.div>
    </div>
  );
}
