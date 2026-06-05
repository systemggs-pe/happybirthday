"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getCountdownParts, type CountdownParts } from "@/lib/utils/countdown";

type CountdownProps = {
  target: string;
};

const labels: Array<[keyof CountdownParts, string]> = [
  ["days", "Dias"],
  ["hours", "Horas"],
  ["minutes", "Min"],
  ["seconds", "Seg"]
];

export function Countdown({ target }: CountdownProps) {
  const [parts, setParts] = useState(() => getCountdownParts(target));

  useEffect(() => {
    const interval = window.setInterval(() => setParts(getCountdownParts(target)), 1000);
    return () => window.clearInterval(interval);
  }, [target]);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Cuenta regresiva">
      {labels.map(([key, label], index) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-bone/12 bg-void/58 p-3 text-center shadow-[inset_0_1px_0_oklch(100%_0_0_/_0.08)]"
        >
          <motion.span
            key={parts[key]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="block font-display text-3xl font-bold leading-none text-phosphor tabular-nums sm:text-4xl"
          >
            {String(parts[key]).padStart(2, "0")}
          </motion.span>
          <span className="mt-2 block text-[11px] font-semibold uppercase text-bone/55">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
