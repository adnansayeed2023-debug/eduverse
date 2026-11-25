import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogClient from "./CatalogClient";

export const metadata: Metadata = {
  title: "Course Catalog",
  description: "Browse EDUVERSE courses in web development, AI, design, marketing, business, Arabic and Islamic studies for kids, teens and university learners.",
};

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-7xl px-4 py-16" />}>
      <CatalogClient />
    </Suspense>
  );
}
