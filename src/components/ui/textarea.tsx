import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[110px] w-full rounded-xl border border-border-warm bg-white/90 px-4 py-3 text-sm text-espresso transition-colors placeholder:text-taupe/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/35 focus-visible:border-bronze disabled:cursor-not-allowed disabled:opacity-50 resize-y",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
