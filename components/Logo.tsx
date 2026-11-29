import Link from "next/link";

export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Cendrel — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-dark.svg" alt="Cendrel" className={className} />
    </Link>
  );
}
