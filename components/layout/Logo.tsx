import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

export function Logo({ width = 144, className }: { width?: number; className?: string }) {
  const logo = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/Elevate-Academy-Logo.svg`;

  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center transition-colors", className)} aria-label={`${site.name} — home`}>
      <span
        aria-hidden
        className="block aspect-[1538/510] bg-current"
        style={{ width, mask: `url("${logo}") center / contain no-repeat` }}
      />
    </Link>
  );
}
