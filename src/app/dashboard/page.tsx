import type { Metadata } from "next";
import { Suspense } from "react";
import StudentDashboard from "./StudentDashboard";

export const metadata: Metadata = { title: "Student Dashboard", robots: { index: false } };

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <StudentDashboard />
    </Suspense>
  );
}
