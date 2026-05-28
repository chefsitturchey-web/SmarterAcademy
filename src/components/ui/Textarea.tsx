import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, id, ...rest }, ref) => {
    const tid = id ?? rest.name;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={tid}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={tid}
          className={cn(
            "w-full resize-y rounded-xl border-[1.5px] border-border bg-canvas px-4 py-3 text-sm leading-relaxed",
            "transition-colors placeholder:text-muted-light focus:outline-none focus:border-pink focus:bg-white focus:ring-4 focus:ring-pink/10",
            error && "border-red-400 focus:border-red-500 focus:ring-red-100",
            className
          )}
          {...rest}
        />
        {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
