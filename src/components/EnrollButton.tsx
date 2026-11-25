"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BadgeCheck, Info, PlayCircle, ShieldCheck } from "lucide-react";
import { btn, Modal } from "./ui";
import { useStore } from "@/lib/store";
import type { Course } from "@/lib/data";

export default function EnrollButton({ course, className = "", full = false }: { course: Course; className?: string; full?: boolean }) {
  const { user, isEnrolled, enroll, toast, celebrate, ready } = useStore();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const cls = `${btn.primary} ${full ? "w-full !py-4 !text-base" : ""} ${className}`;

  if (ready && user && isEnrolled(course.slug)) {
    return (
      <Link href={`/learn/${course.slug}`} className={cls}>
        <PlayCircle size={18} /> Continue learning
      </Link>
    );
  }

  const doEnroll = () => {
    enroll(course.slug);
    setOpen(false);
    celebrate();
    toast("xp", course.price === 0 ? "You're enrolled! +10 XP" : "Enrolled in demo mode. +10 XP", course.price === 0 ? course.title : "No payment was taken. This is a portfolio demo.");
    setTimeout(() => router.push(`/learn/${course.slug}`), 700);
  };

  const onClick = () => {
    if (!user) {
      toast("info", "Please log in to enroll", "Use a one-click demo account on the next screen.");
      router.push(`/login?next=/courses/${course.slug}`);
      return;
    }
    if (course.price === 0) doEnroll();
    else setOpen(true);
  };

  return (
    <>
      <button onClick={onClick} className={cls}>
        <BadgeCheck size={18} /> {course.price === 0 ? "Enroll Now · Free" : `Enroll Now · $${course.price}`}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label="Demo checkout">
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200">
          <Info className="mt-0.5 shrink-0" size={18} />
          <p className="text-sm">
            <strong>Demo mode.</strong> This is a portfolio project. No payment is processed, no card details are collected and nothing is charged.
          </p>
        </div>
        <h2 className="font-display text-2xl font-semibold">Demo checkout</h2>
        <p className="mt-1 text-sm text-muted">{course.title}</p>
        <dl className="mt-5 space-y-2 rounded-2xl bg-surface-2 p-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Course price</dt><dd>${course.oldPrice ?? course.price}</dd></div>
          {course.oldPrice && <div className="flex justify-between text-brand-600"><dt>Launch discount</dt><dd>−${course.oldPrice - course.price}</dd></div>}
          <div className="flex justify-between border-t border-line pt-2 font-semibold"><dt>Total (demo, not charged)</dt><dd>${course.price}</dd></div>
        </dl>
        <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
          <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-brand-500" /> Lifetime access to all lessons</li>
          <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-brand-500" /> Certificate of completion</li>
        </ul>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <button onClick={() => setOpen(false)} className={btn.ghost}>Cancel</button>
          <button onClick={doEnroll} className={btn.primary}>Enroll in demo mode</button>
        </div>
      </Modal>
    </>
  );
}
