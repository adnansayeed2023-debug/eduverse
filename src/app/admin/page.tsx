import type { Metadata } from "next";
import { Suspense } from "react";
import AdminDashboard from "./AdminDashboard";

export const metadata: Metadata = { title: "Admin Panel", robots: { index: false } };

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <AdminDashboard />
    </Suspense>
  );
}
