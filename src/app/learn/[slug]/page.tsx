import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { courses, getCourse } from "@/lib/data";
import Classroom from "./Classroom";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  return { title: c ? `Classroom: ${c.title}` : "Classroom", robots: { index: false } };
}

export default async function LearnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCourse(slug)) notFound();
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <Classroom slug={slug} />
    </Suspense>
  );
}
