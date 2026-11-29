"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
};

export function Reveal({ children, className = "", delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = { transitionDelay: `${delay}ms` };
  const cls = `reveal ${className}`;

  if (as === "section") {
    return (
      <section ref={(el) => { ref.current = el; }} className={cls} style={style}>
        {children}
      </section>
    );
  }
  if (as === "article") {
    return (
      <article ref={(el) => { ref.current = el; }} className={cls} style={style}>
        {children}
      </article>
    );
  }
  if (as === "li") {
    return (
      <li ref={(el) => { ref.current = el; }} className={cls} style={style}>
        {children}
      </li>
    );
  }
  if (as === "figure") {
    return (
      <figure ref={(el) => { ref.current = el; }} className={cls} style={style}>
        {children}
      </figure>
    );
  }
  return (
    <div ref={(el) => { ref.current = el; }} className={cls} style={style}>
      {children}
    </div>
  );
}
