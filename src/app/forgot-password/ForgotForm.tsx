"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import AuthShell, { Field } from "@/components/AuthShell";
import { btn, input } from "@/components/ui";
import { useStore } from "@/lib/store";

export default function ForgotForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const { toast } = useStore();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter the email you signed up with.");
      return;
    }
    setError("");
    setSent(true);
    toast("info", "Reset link sent (demo)", "No email is actually sent in this portfolio demo.");
  };
  return (
    <AuthShell title="Forgot your password?" sub="No worries, it happens to the best of us.">
      {sent ? (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card p-8 text-center">
          <motion.div className="text-6xl" animate={{ x: [0, 20, 200], y: [0, -10, -80], opacity: [1, 1, 0] }} transition={{ duration: 1.6, delay: 0.3 }} aria-hidden="true">✉️</motion.div>
          <h2 className="mt-2 font-display text-2xl font-semibold">Check your inbox</h2>
          <p className="mt-2 text-muted">If an account exists for <strong className="text-ink">{email}</strong>, a reset link is on its way. In this demo, no real email is sent. Use <code className="rounded bg-surface-3 px-1">demo1234</code> with the demo accounts.</p>
          <Link href="/login" className={btn.primary + " mt-6"}><ArrowLeft size={16} /> Back to log in</Link>
        </motion.div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <Field label="Email address" error={error}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="you@example.com" aria-invalid={!!error} />
          </Field>
          <button className={btn.primary + " w-full !py-3.5"}><Send size={16} /> Send reset link</button>
          <p className="text-center text-sm"><Link href="/login" className="font-semibold text-brand-600 hover:underline">Back to log in</Link></p>
        </form>
      )}
    </AuthShell>
  );
}
