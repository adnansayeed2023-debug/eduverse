"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap, School, UserPlus } from "lucide-react";
import AuthShell, { Field } from "@/components/AuthShell";
import { btn, input } from "@/components/ui";
import { useStore } from "@/lib/store";

function strength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

export default function RegisterForm() {
  const params = useSearchParams();
  const [role, setRole] = useState<"student" | "instructor">(params.get("role") === "instructor" ? "instructor" : "student");
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "", age: "university", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { register, toast, celebrate } = useStore();
  const router = useRouter();
  const st = strength(f.password);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = "Enter a valid email address.";
    if (f.password.length < 8) errs.password = "Use at least 8 characters.";
    else if (st < 2) errs.password = "Add a number or capital letter to make it stronger.";
    if (f.confirm !== f.password) errs.confirm = "Passwords don't match.";
    if (!f.terms) errs.terms = "Please accept the terms to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast("error", "Please fix the highlighted fields");
      return;
    }
    const res = register({ name: f.name.trim(), email: f.email.trim(), password: f.password, role });
    if (!res.ok) {
      setErrors({ email: res.error! });
      toast("error", "Couldn't create account", res.error);
      return;
    }
    celebrate();
    toast("success", `Welcome to EDUVERSE, ${f.name.split(" ")[0]}! 🎉`, role === "instructor" ? "Your instructor studio is ready." : "Pick your first course to earn XP.");
    router.push(role === "instructor" ? "/instructor" : "/dashboard");
  };

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  return (
    <AuthShell title="Create your account" sub="Free forever. Upgrade anytime.">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-surface-3 p-1" role="radiogroup" aria-label="Account type">
        {([["student", "I'm a learner", <School key="s" size={16} />], ["instructor", "I'm an instructor", <GraduationCap key="i" size={16} />]] as const).map(([r, l, icon]) => (
          <button key={r} type="button" role="radio" aria-checked={role === r} onClick={() => setRole(r)} className={`relative flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${role === r ? "text-white" : "text-ink-soft"}`}>
            {role === r && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-brand-600 shadow" />}
            <span className="relative flex items-center gap-2">{icon} {l}</span>
          </button>
        ))}
      </div>
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <Field label="Full name" error={errors.name}>
          <input value={f.name} onChange={set("name")} autoComplete="name" className={input} placeholder="Aisha Rahman" aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={f.email} onChange={set("email")} autoComplete="email" className={input} placeholder="you@example.com" aria-invalid={!!errors.email} />
        </Field>
        {role === "student" && (
          <Field label="Learning stage" hint="We'll recommend age-friendly courses.">
            <select value={f.age} onChange={set("age")} className={input}>
              <option value="kids">Kids (6–12) · parent account</option>
              <option value="school">School (13–18)</option>
              <option value="university">University & professional</option>
            </select>
          </Field>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" error={errors.password}>
            <input type="password" value={f.password} onChange={set("password")} autoComplete="new-password" className={input} placeholder="8+ characters" aria-invalid={!!errors.password} />
          </Field>
          <Field label="Confirm password" error={errors.confirm}>
            <input type="password" value={f.confirm} onChange={set("confirm")} autoComplete="new-password" className={input} placeholder="Repeat password" aria-invalid={!!errors.confirm} />
          </Field>
        </div>
        {f.password && (
          <div>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <motion.span key={i} className="h-1.5 flex-1 rounded-full" animate={{ backgroundColor: i < st ? ["#f43f5e", "#f59e0b", "#10b981", "#059669"][st - 1] : "var(--line)" }} />
              ))}
            </div>
            <p className="mt-1 text-xs text-muted">Strength: {["Very weak", "Weak", "Okay", "Strong", "Excellent"][st]}</p>
          </div>
        )}
        <label className="flex items-start gap-2 text-sm text-muted">
          <input type="checkbox" checked={f.terms} onChange={set("terms")} className="mt-0.5 h-4 w-4 accent-brand-600" />
          <span>I agree to the Terms and Privacy Policy{role === "student" && f.age === "kids" ? ", and I am the parent or guardian creating this account" : ""}.</span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs font-medium text-rose-600" role="alert">{errors.terms}</p>}
        <button className={btn.primary + " w-full !py-3.5"}><UserPlus size={18} /> Create {role} account</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-brand-600 hover:underline">Log in</Link></p>
    </AuthShell>
  );
}
