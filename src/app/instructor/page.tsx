import type { Metadata } from "next";
import { Suspense } from "react";
import InstructorDashboard from "./InstructorDashboard";

export const metadata: Metadata = { title: "Instructor Studio", robots: { index: false } };

export default function InstructorPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <InstructorDashboard />
    </Suspense>
  );
}
