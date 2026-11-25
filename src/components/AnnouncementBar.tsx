"use client";

import { X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";

export default function AnnouncementBar() {
  const { state } = useStore();
  const [hidden, setHidden] = useState(false);
  if (hidden || !state.site.announcement) return null;
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-brand-800 via-brand-600 to-brand-800 text-white">
      <span className="shine pointer-events-none absolute inset-0 animate-shimmer opacity-40" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-3 px-10 py-2.5 text-center text-xs font-medium sm:text-sm">
        <p>
          {state.site.announcement}{" "}
          <Link href="/#pricing" className="ml-1 font-bold text-gold-400 underline-offset-4 hover:underline">Claim offer →</Link>
        </p>
        <button onClick={() => setHidden(true)} className="absolute right-3 rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white" aria-label="Dismiss announcement">
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
