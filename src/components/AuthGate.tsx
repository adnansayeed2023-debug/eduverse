"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { Mascot } from "./Art";
import { btn } from "./ui";
import { useStore, type Role } from "@/lib/store";
import { usePathname } from "next/navigation";

export default function AuthGate({ roles, children }: { roles?: Role[]; children: React.ReactNode }) {
  const { ready, user } = useStore();
  const path = usePathname();
  if (!ready) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-7xl place-items-center px-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" aria-label="Loading" />
      </div>
    );
  }
  if (!user || (roles && !roles.includes(user.role))) {
    return (
      <div className="mx-auto grid min-h-[65vh] max-w-lg place-items-center px-4 py-16 text-center">
        <div>
          <Mascot className="mx-auto h-36 w-36" mood="wave" />
          <h1 className="mt-4 font-display text-3xl font-semibold">{user ? "This area needs a different role" : "Please log in to continue"}</h1>
          <p className="mt-2 text-muted">
            {user
              ? `You're signed in as a ${user.role}. Use the ${roles?.join(" or ")} demo account to open this page.`
              : "Sign in with your account or use a one-click demo account."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={`/login?next=${encodeURIComponent(path)}`} className={btn.primary}><Lock size={16} /> Log in</Link>
            <Link href="/register" className={btn.ghost}>Create account</Link>
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
