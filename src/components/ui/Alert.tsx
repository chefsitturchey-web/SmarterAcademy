import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "success" | "error" | "info" | "warning";

const variantClass: Record<Variant, string> = {
  success: "bg-green-soft text-green border-green/30",
  error: "bg-red-50 text-red-700 border-red-200",
  info: "bg-blue-soft text-blue border-blue/30",
  warning: "bg-yellow/20 text-orange-700 border-yellow/40",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
}

export function Alert({ variant = "info", className, ...rest }: AlertProps) {
  return (
    <div
      className={cn(
        "rounded-xl border-[1.5px] px-4 py-3 text-sm",
        variantClass[variant],
        className
      )}
      role={variant === "error" ? "alert" : "status"}
      {...rest}
    />
  );
}
