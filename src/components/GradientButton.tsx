import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export default function GradientButton({
  children,
  className,
  variant = "primary",
  ...props
}: GradientButtonProps) {
  if (variant === "outline") {
    return (
      <button
        className={cn(
          "px-6 py-3 rounded-full font-semibold transition-all border-2 border-primary text-primary hover:bg-primary/5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-full font-semibold text-white transition-all active:scale-95 shadow-lg shadow-primary/20 hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed",
        variant === "primary" ? "gradient-purple" : "bg-secondary text-primary",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
