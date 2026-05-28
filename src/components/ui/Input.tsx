import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftSlot, rightSlot, className, id, ...rest }, ref) => {
    const inputId = id ?? rest.name;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftSlot && (
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-light">
              {leftSlot}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "w-full rounded-xl border-[1.5px] border-border bg-canvas px-4 py-3 text-sm",
              "transition-colors placeholder:text-muted-light focus:outline-none focus:border-pink focus:bg-white focus:ring-4 focus:ring-pink/10",
              leftSlot && "pl-11",
              rightSlot && "pr-12",
              error && "border-red-400 focus:border-red-500 focus:ring-red-100",
              className
            )}
            {...rest}
          />
          {rightSlot && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">{rightSlot}</span>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
