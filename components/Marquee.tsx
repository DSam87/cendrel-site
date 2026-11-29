import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="marquee py-6" aria-hidden="true">
      <div className="marquee-track gap-10 md:gap-14">
        <div className="flex shrink-0 items-center gap-10 md:gap-14">{children}</div>
        <div className="flex shrink-0 items-center gap-10 md:gap-14">{children}</div>
      </div>
    </div>
  );
}
