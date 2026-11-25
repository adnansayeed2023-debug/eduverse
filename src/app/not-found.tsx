import Link from "next/link";
import { Mascot } from "@/components/Art";
import { btn } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[65vh] max-w-xl place-items-center px-4 py-16 text-center">
      <div>
        <Mascot className="mx-auto h-40 w-40" mood="wave" />
        <p className="mt-4 font-display text-7xl font-semibold text-gradient">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Oops! This page skipped class.</h1>
        <p className="mt-2 text-muted">The page you're looking for doesn't exist or has moved.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className={btn.primary}>Back home</Link>
          <Link href="/courses" className={btn.ghost}>Browse courses</Link>
        </div>
      </div>
    </div>
  );
}
