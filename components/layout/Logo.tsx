import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

export function Logo({ size = 72, className }: { size?: number; className?: string }) {
  const phoenix = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`;

  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center transition-colors", className)} aria-label={`${site.name} — home`}>
      <span
        aria-hidden
        className="block aspect-square bg-current"
        style={{ width: size, mask: `url("${phoenix}") center / contain no-repeat` }}
      />
    </Link>
  );
}
