import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated";
}

export function Card({
  variant = "default",
  className,
  children,
  ...props
}: CardProps) {
  const baseClasses =
    "rounded-3xl border border-[#d8d1c6] bg-white p-7";
  const elevatedClasses =
    "rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_30px_80px_rgba(34,34,37,0.08)]";

  const finalClasses = variant === "elevated" ? elevatedClasses : baseClasses;

  return (
    <div
      className={cn(finalClasses, className)}
      {...props}
    >
      {children}
    </div>
  );
}
