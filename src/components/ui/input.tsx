import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-border-warm bg-white/90 px-4 py-2 text-sm text-espresso transition-colors placeholder:text-taupe/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/35 focus-visible:border-bronze disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
