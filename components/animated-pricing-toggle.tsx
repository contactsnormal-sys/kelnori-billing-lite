"use client";

import React from "react";
import { motion } from "framer-motion";

export interface AnimatedPricingToggleProps {
  value: "monthly" | "annual";
  onChange: (next: "monthly" | "annual") => void;
}

export function AnimatedPricingToggle({ value, onChange }: AnimatedPricingToggleProps) {
  return (
    <div
      className="inline-flex p-1 rounded-full border text-xs"
      style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
    >
      {(["monthly", "annual"] as const).map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          className="relative px-4 py-1.5 rounded-full font-semibold transition-colors"
          style={{ color: value === mode ? "var(--accent-fg)" : "var(--fg-muted)" }}
        >
          {value === mode && (
            <motion.span
              layoutId="kelnori-billing-pill"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-full"
              style={{ background: "var(--accent)" }}
            />
          )}
          <span className="relative z-10">
            {mode === "monthly" ? "Monthly" : "Annual (Save 20%)"}
          </span>
        </button>
      ))}
    </div>
  );
}
