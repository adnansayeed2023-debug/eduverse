"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import AuthShell, { Field } from "@/components/AuthShell";
import { btn, input } from "@/components/ui";
import { dashFor } from "@/components/Navbar";
import { DEMO, useStore, type Role } from "@/lib/store";

export default function LoginForm() {
  const { login, toast, celebrate } = useStore();
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  const finish = (role: Role) => {
    celebrate();
    toast("success", "Welcome back! 👋", "Your progress has been loaded.");
    const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : null;
    router.push(safeNext ?? dashFor(role));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (password.length < 6) errs.password = "Password must be at least 6 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (!res.ok) {
        setErrors({ form: res.error });
        toast("error", "Login failed", res.error);
        return;
      }
      finish(res.role!);
    }, 500);
  };

  const quick = (role: keyof typeof DEMO) => {
    const res = login(DEMO[role].email, DEMO[role].password);
    if (res.ok) finish(res.role!);
    else toast("error", "Demo login failed", res.error);
  };

  return (
    <AuthShell title="Welcome back!" sub="Log in to continue your learning streak.">
      <div className="grid grid-cols-3 gap-2">
        {([["student", "🦊", "Student"], ["instructor", "🦉", "Instructor"], ["admin", "🛡️", "Admin"]] as const).map(([r, e, l], i) => (
          <motion.button key={r} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }} onClick={() => quick(r)} className="card flex flex-col items-center gap-1 p-3 text-sm font-semibold transition hover:border-brand-400 hover:shadow-lg">
            <span className="text-2xl">{e}</span>
            {l}
            <span className="text-[10px] font-medium text-muted">1-click demo</span>
          </motion.button>
        ))}
      </div>
      <div className="my-6 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" /> or use email <span className="h-px flex-1 bg-line" /></div>
      <form onSubmit={submit} noValidate className="space-y-4">
        {errors.form && <p className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" role="alert">{errors.form}</p>}
        <Field label="Email" error={errors.email}>
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="you@example.com" aria-invalid={!!errors.email} />
        </Field>
        <Field label="Password" error={errors.password}>
          <span className="relative block">
            <input type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input + " pr-12"} placeholder="••••••••" aria-invalid={!!errors.password} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink" aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </span>
        </Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted"><input type="checkbox" defaultChecked className="h-4 w-4 accent-brand-600" /> Remember me</label>
          <Link href="/forgot-password" className="font-semibold text-brand-600 hover:underline">Forgot password?</Link>
        </div>
        <button disabled={loading} className={btn.primary + " w-full !py-3.5"}>
          {loading ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <LogIn size={18} />} Log in
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">New here? <Link href="/register" className="font-semibold text-brand-600 hover:underline">Create a free account</Link></p>
      <p className="mt-3 text-center text-xs text-muted">Demo password for all demo accounts: <code className="rounded bg-surface-3 px-1.5 py-0.5">demo1234</code></p>
    </AuthShell>
  );
}
