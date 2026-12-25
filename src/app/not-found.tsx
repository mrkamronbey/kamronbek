import Link from "next/link";
import { NotFoundSign } from "@/shared/components/NotFoundSign";

/**
 * Root (locale-less) not-found fallback. Localized 404s are handled by
 * src/app/[locale]/not-found.tsx; this only shows for paths outside any locale.
 */
export default function NotFound() {
  return (
    <NotFoundSign title="This page doesn't exist" desc="It may have been moved or deleted.">
      <Link href="/" className="inline-flex min-h-12 items-center rounded-lg bg-route px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-white">
        Back to home
      </Link>
    </NotFoundSign>
  );
}
