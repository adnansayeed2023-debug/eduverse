"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { Mascot } from "@/components/Art";
import { btn } from "@/components/ui";
import { audiences, categories, courses, type Audience, type CategoryId, type Level } from "@/lib/data";
import { useStore } from "@/lib/store";

type Sort = "popular" | "newest" | "rating" | "price-asc" | "price-desc";

export default function CatalogClient() {
  const params = useSearchParams();
  const router = useRouter();
  const { state, data, updatePrefs } = useStore();
  const kidMode = !!data?.prefs.kidMode;
  const [showFilters, setShowFilters] = useState(false);

  const q = params.get("q") ?? "";
  const category = (params.get("category") ?? "") as CategoryId | "";
  const level = (params.get("level") ?? "") as Level | "";
  const price = (params.get("price") ?? "") as "free" | "paid" | "";
  const age = (params.get("age") ?? "") as Audience | "";
  const sort = (params.get("sort") ?? "popular") as Sort;

  const set = (key: string, value: string) => {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    router.replace(`/courses${p.toString() ? `?${p}` : ""}`, { scroll: false });
  };

  const results = useMemo(() => {
    const term = q.toLowerCase().trim();
    let list = courses.filter((c) => !state.hiddenCategories.includes(c.category));
    if (term) list = list.filter((c) => [c.title, c.subtitle, c.description, ...c.tags, categories.find((x) => x.id === c.category)?.name ?? ""].join(" ").toLowerCase().includes(term));
    if (category) list = list.filter((c) => c.category === category);
    if (level) list = list.filter((c) => c.level === level);
    if (price) list = list.filter((c) => (price === "free" ? c.price === 0 : c.price > 0));
    if (age) list = list.filter((c) => c.audience === age);
    if (kidMode) list = list.filter((c) => c.audience === "kids");
    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sort) {
        case "newest": return b.createdAt.localeCompare(a.createdAt);
        case "rating": return b.rating - a.rating;
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        default: return b.students - a.students;
      }
    });
    return sorted;
  }, [q, category, level, price, age, sort, state.hiddenCategories, kidMode]);

  const activeCount = [category, level, price, age].filter(Boolean).length;
  const ageInfo = audiences.find((a) => a.id === age);

  const chip = (active: boolean) => `rounded-full border px-3.5 py-2 text-sm font-medium transition ${active ? "border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/25" : "border-line bg-surface text-ink-soft hover:border-brand-400"}`;

  const filters = (
    <div className="space-y-7">
      <FilterGroup title="Learner age">
        <button className={chip(!age)} onClick={() => set("age", "")}>All ages</button>
        {audiences.map((a) => (
          <button key={a.id} className={chip(age === a.id)} onClick={() => set("age", age === a.id ? "" : a.id)}>{a.emoji} {a.name.split(" ")[0]}</button>
        ))}
      </FilterGroup>
      <FilterGroup title="Category">
        <button className={chip(!category)} onClick={() => set("category", "")}>All</button>
        {categories.filter((c) => !state.hiddenCategories.includes(c.id)).map((c) => (
          <button key={c.id} className={chip(category === c.id)} onClick={() => set("category", category === c.id ? "" : c.id)}>{c.emoji} {c.short}</button>
        ))}
      </FilterGroup>
      <FilterGroup title="Level">
        {(["", "Beginner", "Intermediate", "Advanced"] as const).map((l) => (
          <button key={l || "all"} className={chip(level === l)} onClick={() => set("level", l)}>{l || "Any level"}</button>
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        {([["", "All"], ["free", "Free"], ["paid", "Paid"]] as const).map(([v, label]) => (
          <button key={label} className={chip(price === v)} onClick={() => set("price", v)}>{label}</button>
        ))}
      </FilterGroup>
      {activeCount > 0 && (
        <button onClick={() => router.replace(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses", { scroll: false })} className="text-sm font-semibold text-rose-600 hover:underline">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 text-white">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-blob bg-gold-500/30 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-bold uppercase tracking-wider text-gold-400">
              {ageInfo ? `${ageInfo.emoji} ${ageInfo.name} · ${ageInfo.ages}` : "Course catalog"}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
              {ageInfo ? `Courses for ${ageInfo.name}s` : "Find your next adventure"}
            </motion.h1>
            <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} onSubmit={(e) => e.preventDefault()} className="relative mt-6" role="search">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted" size={20} />
              <input
                defaultValue={q}
                key={q}
                onChange={(e) => set("q", e.target.value)}
                placeholder="Search Python, Arabic, design…"
                aria-label="Search courses"
                className="w-full rounded-full border-0 bg-white py-4 pl-14 pr-5 text-base text-slate-900 shadow-2xl outline-none ring-4 ring-white/20 focus:ring-gold-400/60"
              />
            </motion.form>
          </div>
          <Mascot className="hidden h-44 w-44 shrink-0 md:block" mood="wave" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">{filters}</div>
          </aside>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted" aria-live="polite">
                <strong className="text-ink">{results.length}</strong> course{results.length === 1 ? "" : "s"}{q && <> for “<strong className="text-ink">{q}</strong>”</>}
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowFilters(true)} className={btn.smallGhost + " lg:hidden"}>
                  <SlidersHorizontal size={14} /> Filters {activeCount > 0 && `(${activeCount})`}
                </button>
                <label className="flex items-center gap-2 text-sm">
                  <span className="hidden text-muted sm:inline">Sort by</span>
                  <select value={sort} onChange={(e) => set("sort", e.target.value === "popular" ? "" : e.target.value)} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium outline-none focus:border-brand-500">
                    <option value="popular">Most popular</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Highest rated</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                  </select>
                </label>
              </div>
            </div>

            {kidMode && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                <span>🧸 Kid-safe mode is on, so only kid-friendly courses are shown.</span>
                <button onClick={() => updatePrefs({ kidMode: false })} className="font-semibold underline">Turn off</button>
              </div>
            )}
            {results.length === 0 ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card mt-8 grid place-items-center px-6 py-16 text-center">
                <Mascot className="h-32 w-32" />
                <h2 className="mt-4 font-display text-2xl font-semibold">No courses match… yet!</h2>
                <p className="mt-2 max-w-sm text-muted">Try a different search word or clear some filters.</p>
                <button onClick={() => router.replace("/courses")} className={btn.primary + " mt-6"}>Reset search</button>
              </motion.div>
            ) : (
              <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {results.map((c, i) => (
                    <motion.div key={c.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}>
                      <CourseCard course={c} index={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-brand-950/50" onClick={() => setShowFilters(false)} aria-label="Close filters" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 280 }} className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[2rem] bg-bg p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)} className="grid h-10 w-10 place-items-center rounded-full bg-surface-3" aria-label="Close filters"><X size={18} /></button>
              </div>
              {filters}
              <button onClick={() => setShowFilters(false)} className={btn.primary + " mt-8 w-full"}>Show {results.length} courses</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}
