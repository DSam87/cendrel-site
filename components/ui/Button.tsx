import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2";

  const variantClasses = {
    primary:
      "bg-[#222225] text-white hover:opacity-90 rounded-xl",
    secondary:
      "border border-[#cfc6b8] text-[#222225] hover:bg-[#ece7dd] rounded-xl",
  };

  const sizeClasses = {
    sm: "px-4 py-2.5 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
