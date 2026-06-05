import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { clsx } from "clsx";

type FieldShellProps = {
  label: string;
  hint?: string;
  children: ReactNode;
};

export function FieldShell({ label, hint, children }: FieldShellProps) {
  return (
    <label className="grid gap-2 text-left">
      <span className="text-xs font-semibold uppercase text-bone/70">{label}</span>
      {children}
      {hint ? <span className="text-xs leading-relaxed text-bone/48">{hint}</span> : null}
    </label>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        "min-h-12 w-full rounded-2xl border border-bone/14 bg-void/70 px-4 py-3 text-base text-bone shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.08)] outline-none transition duration-300 placeholder:text-bone/32 focus:border-phosphor/70",
        className
      )}
      {...props}
    />
  );
}

export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={clsx(
        "min-h-28 w-full resize-y rounded-2xl border border-bone/14 bg-void/70 px-4 py-3 text-base text-bone shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.08)] outline-none transition duration-300 placeholder:text-bone/32 focus:border-phosphor/70",
        className
      )}
      {...props}
    />
  );
}
