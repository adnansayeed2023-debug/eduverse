"use client";

import { CheckCircle2, Info, Sparkles, X, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";

const icons = {
  success: <CheckCircle2 className="text-brand-500" size={20} />,
  error: <XCircle className="text-rose-500" size={20} />,
  info: <Info className="text-sky-500" size={20} />,
  xp: <Sparkles className="text-gold-500" size={20} />,
};

export default function Toaster() {
  const { toasts, dismissToast, confetti } = useStore();
  const [pieces, setPieces] = useState<{ id: number; left: number; color: string; dx: number; rot: number; dur: number; delay: number; round: boolean }[]>([]);

  useEffect(() => {
    if (!confetti) return;
    const colors = ["#10b981", "#d4a940", "#34d399", "#f59e0b", "#f472b6", "#60a5fa", "#a78bfa"];
    const batch = Array.from({ length: 90 }, (_, i) => ({
      id: confetti * 1000 + i,
      left: Math.random() * 100,
      color: colors[i % colors.length],
      dx: (Math.random() - 0.5) * 240,
      rot: (Math.random() - 0.5) * 1080,
      dur: 1.8 + Math.random() * 1.6,
      delay: Math.random() * 0.4,
      round: Math.random() > 0.6,
    }));
    setPieces(batch);
    const t = setTimeout(() => setPieces([]), 4000);
    return () => clearTimeout(t);
  }, [confetti]);

  return (
    <>
      <div className="pointer-events-none fixed bottom-4 right-4 left-4 z-[150] flex flex-col items-end gap-2 sm:left-auto" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="card pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 p-4 shadow-xl">
            <span className="mt-0.5">{icons[t.kind]}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{t.title}</p>
              {t.body && <p className="mt-0.5 text-xs text-muted">{t.body}</p>}
            </div>
            <button onClick={() => dismissToast(t.id)} className="text-muted hover:text-ink" aria-label="Dismiss notification">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            background: p.color,
            borderRadius: p.round ? "999px" : "2px",
            animationDelay: `${p.delay}s`,
            ["--dx" as string]: `${p.dx}px`,
            ["--rot" as string]: `${p.rot}deg`,
            ["--dur" as string]: `${p.dur}s`,
          }}
        />
      ))}
    </>
  );
}
