"use client";

import { motion } from "framer-motion";
import { Radar } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type RouteRevealProps = {
  onComplete: () => void;
};

const steps = ["Calculando ruta...", "Buscando sobrevivientes...", "Destino encontrado..."];

export function RouteReveal({ onComplete }: RouteRevealProps) {
  const [active, setActive] = useState(0);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const timers = steps.map((_, index) =>
      window.setTimeout(() => setActive(index), index * 900)
    );
    const complete = window.setTimeout(() => completeRef.current(), steps.length * 900 + 1100);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(complete);
    };
  }, [onComplete]);

  return (
    <div className="grid gap-6">
      <div className="relative mx-auto grid size-44 place-items-center rounded-full border border-phosphor/25 bg-phosphor/5">
        <span className="absolute inset-4 rounded-full border border-phosphor/15" />
        <span className="absolute inset-8 rounded-full border border-phosphor/10" />
        <motion.span
          className="absolute left-1/2 top-1/2 h-px w-20 origin-left bg-phosphor/70"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />
        <Radar size={42} strokeWidth={1.4} className="text-phosphor" />
      </div>

      <div className="grid gap-2" aria-live="polite">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0.28, x: -8 }}
            animate={{
              opacity: index <= active ? 1 : 0.28,
              x: index <= active ? 0 : -8
            }}
            className="flex items-center gap-3 rounded-2xl border border-bone/10 bg-void/54 px-4 py-3 text-sm"
          >
            <span className="size-2 rounded-full bg-phosphor shadow-[0_0_16px_oklch(78%_0.18_145_/_0.8)]" />
            <span>{step}</span>
          </motion.div>
        ))}
      </div>

      <svg viewBox="0 0 320 120" className="h-32 w-full overflow-visible" aria-hidden="true">
        <motion.path
          d="M18 92 C74 14, 128 112, 182 52 S268 10, 302 84"
          fill="none"
          stroke="oklch(78% 0.18 145)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          r="8"
          fill="oklch(49% 0.19 28)"
          animate={{
            cx: [18, 74, 128, 182, 244, 302],
            cy: [92, 14, 112, 52, 30, 84]
          }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}
