import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/lib/data";
import CertificateView from "./CertificateView";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export const metadata: Metadata = { title: "Certificate", robots: { index: false } };

export default async function CertificatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCourse(slug)) notFound();
  return <CertificateView slug={slug} />;
}
