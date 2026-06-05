import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "danger";
};

export function ActionButton({
  children,
  icon,
  variant = "primary",
  className,
  ...props
}: ActionButtonProps) {
  return (
    <button
      className={clsx(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-semibold transition duration-500 [transition-timing-function:var(--ease-out-expo)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "bg-bone text-void shadow-signal hover:bg-phosphor focus-visible:outline-phosphor",
        variant === "secondary" &&
          "border border-bone/15 bg-bone/8 text-bone hover:border-bone/35 hover:bg-bone/12",
        variant === "danger" &&
          "border border-blood/60 bg-blood/20 text-bone hover:bg-blood/35",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {icon ? (
        <span
          aria-hidden="true"
          className={clsx(
            "grid size-8 place-items-center rounded-full transition duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-px",
            variant === "primary" ? "bg-void/10 text-void" : "bg-bone/10 text-bone"
          )}
        >
          {icon}
        </span>
      ) : null}
    </button>
  );
}
