"use client";

import { motion } from "framer-motion";
import { Mascot } from "./Art";

export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="relative hidden overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-950 p-12 text-white shadow-2xl lg:block">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 animate-blob bg-gold-500/30 blur-3xl" />
        <p className="relative text-sm font-bold uppercase tracking-wider text-gold-400">Learn Today. Lead Tomorrow.</p>
        <h2 className="relative mt-3 font-display text-4xl font-semibold leading-tight">Your learning adventure starts here.</h2>
        <p className="relative mt-4 max-w-md text-brand-100/80">Join 250,000 kids, teens and university learners earning XP, collecting badges and building real skills.</p>
        <div className="relative mt-10 flex items-end justify-between">
          <Mascot className="h-56 w-56" mood="wave" />
          <div className="space-y-3">
            {["🔥 7-day streak", "🏆 Course Champion", "🎓 Certificate ready"].map((t, i) => (
              <motion.div key={t} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0, y: [0, -6, 0] }} transition={{ delay: 0.3 + i * 0.15, y: { duration: 3, repeat: Infinity, delay: i * 0.4 } }} className="rounded-2xl bg-white/15 px-4 py-3 text-sm font-semibold backdrop-blur">
                {t}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-md">
        <h1 className="font-display text-4xl font-semibold">{title}</h1>
        <p className="mt-2 text-muted">{sub}</p>
        <div className="mt-8">{children}</div>
      </motion.div>
    </div>
  );
}

export function Field({ label, error, children, hint }: { label: string; error?: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && (
        <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-1 block text-xs font-medium text-rose-600" role="alert">
          {error}
        </motion.span>
      )}
    </label>
  );
}
