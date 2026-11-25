"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { btn } from "./ui";
import type { QuizQuestion } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Quiz({ questions, quizKey, onPass, title = "Checkpoint Quiz" }: { questions: QuizQuestion[]; quizKey: string; onPass?: () => void; title?: string }) {
  const { saveQuiz, celebrate, toast, data } = useStore();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = questions[idx];
  const best = data?.quizScores[quizKey];

  const check = () => {
    if (picked === null) {
      toast("error", "Pick an answer first", "Tap one of the options.");
      return;
    }
    setChecked(true);
    if (picked === q.answer) setCorrect((c) => c + 1);
  };
  const next = () => {
    if (idx + 1 >= questions.length) {
      const score = Math.round((correct / questions.length) * 100);
      setFinished(true);
      saveQuiz(quizKey, score);
      if (score >= 75) {
        celebrate();
        toast("xp", `Quiz passed with ${score}%! 🎉`, "Bonus XP added to your profile.");
        onPass?.();
      } else {
        toast("info", `You scored ${score}%`, "You need 75% to pass. Give it another go!");
      }
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setChecked(false);
  };
  const retry = () => {
    setIdx(0);
    setPicked(null);
    setChecked(false);
    setCorrect(0);
    setFinished(false);
  };

  if (finished) {
    const score = Math.round((correct / questions.length) * 100);
    const pass = score >= 75;
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-6 text-center">
        <motion.div animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] }} transition={{ duration: 1, repeat: pass ? 2 : 0 }} className={`mx-auto grid h-24 w-24 place-items-center rounded-full ${pass ? "bg-gold-100 text-gold-600" : "bg-surface-3 text-muted"}`}>
          <Trophy size={48} />
        </motion.div>
        <h3 className="mt-5 font-display text-3xl font-semibold">{pass ? "Amazing work!" : "Almost there!"}</h3>
        <p className="mt-2 text-muted">You answered {correct} of {questions.length} correctly.</p>
        <p className={`mt-4 font-display text-6xl font-semibold ${pass ? "text-brand-600" : "text-gold-600"}`}>{score}%</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={retry} className={btn.ghost}><RotateCcw size={16} /> Try again</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400">{title} · Question {idx + 1} of {questions.length}</p>
        {best !== undefined && <p className="text-xs font-semibold text-gold-600">Best: {best}%</p>}
      </div>
      <div className="mt-3 flex gap-1.5">
        {questions.map((_, i) => (
          <span key={i} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${i < idx || (i === idx && checked) ? "bg-brand-500" : i === idx ? "bg-gold-400" : "bg-surface-3"}`} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
          <h3 className="mt-6 font-display text-2xl font-semibold">{q.q}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Answers">
            {q.options.map((o, i) => {
              const st = !checked ? (picked === i ? "picked" : "idle") : i === q.answer ? "right" : picked === i ? "wrong" : "dim";
              return (
                <motion.button
                  key={o}
                  role="radio"
                  aria-checked={picked === i}
                  disabled={checked}
                  whileTap={{ scale: 0.96 }}
                  animate={st === "wrong" ? { x: [0, -8, 8, -5, 5, 0] } : st === "right" ? { scale: [1, 1.05, 1] } : {}}
                  onClick={() => setPicked(i)}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left font-medium transition ${
                    st === "picked" ? "border-brand-500 bg-brand-50 dark:bg-brand-900/30" : st === "right" ? "border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-900/30 dark:text-brand-200" : st === "wrong" ? "border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : st === "dim" ? "border-line opacity-50" : "border-line hover:border-brand-300 hover:bg-surface-2"
                  }`}
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-sm font-bold ${st === "picked" || st === "right" ? "bg-brand-600 text-white" : st === "wrong" ? "bg-rose-500 text-white" : "bg-surface-3"}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {o}
                  {st === "right" && <CheckCircle2 size={20} className="ml-auto text-brand-600" />}
                  {st === "wrong" && <XCircle size={20} className="ml-auto text-rose-500" />}
                </motion.button>
              );
            })}
          </div>
          {checked && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl p-4 text-sm ${picked === q.answer ? "bg-brand-50 text-brand-800 dark:bg-brand-900/30 dark:text-brand-200" : "bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"}`}>
              <strong>{picked === q.answer ? "Correct! " : "Good try! "}</strong>{q.explain}
            </motion.p>
          )}
          <div className="mt-6 flex justify-end">
            {!checked ? (
              <button onClick={check} className={btn.primary}>Check answer</button>
            ) : (
              <button onClick={next} className={btn.primary}>{idx + 1 >= questions.length ? "See results" : "Next question"} <ArrowRight size={16} /></button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
