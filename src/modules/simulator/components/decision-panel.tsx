"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { DialogueOption } from "@/types";
import { Search, ClipboardList, Heart, LogOut } from "lucide-react";
import { clinicalCopy } from "@/lib/clinical-copy";
import { tokens } from "@/styles/tokens";

const categoryConfig = {
  explore: { icon: Search, label: "Explorar", color: "hover:border-info/35 hover:bg-info/[0.06] hover:shadow-[0_0_20px_-8px_hsl(var(--info)/0.3)]" },
  assess: { icon: ClipboardList, label: "Evaluar", color: "hover:border-primary/35 hover:bg-primary/[0.06] hover:shadow-[var(--shadow-glow-primary)]" },
  intervene: { icon: Heart, label: "Intervenir", color: "hover:border-success/35 hover:bg-success/[0.06]" },
  close: { icon: LogOut, label: "Cerrar", color: "hover:border-muted-foreground/30 hover:bg-muted/40" },
};

interface DecisionPanelProps {
  options: DialogueOption[];
  onSelect: (option: DialogueOption) => void;
  disabled?: boolean;
}

export function DecisionPanel({ options, onSelect, disabled }: DecisionPanelProps) {
  if (options.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.4, ease: tokens.motion.easeOut }}
      className="glass-panel border-t border-border/40 px-4 py-5 md:px-8 md:py-6"
    >
      <p className="mb-4 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Selecciona tu {clinicalCopy.decision.toLowerCase()}
      </p>
      <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
        {options.map((option, index) => {
          const cat = option.category ? categoryConfig[option.category] : null;
          const Icon = cat?.icon;

          return (
            <motion.button
              key={option.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.06 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              disabled={disabled}
              onClick={() => onSelect(option)}
              className={cn(
                "group flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4 text-left shadow-[var(--shadow-sm)]",
                "transition-all duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "disabled:cursor-not-allowed disabled:opacity-50",
                cat?.color ?? "hover:border-primary/30 hover:bg-primary/[0.04]"
              )}
            >
              {Icon && (
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon className="h-4 w-4" />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold">{option.label}</p>
                {option.description && (
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {option.description}
                  </p>
                )}
                {cat && (
                  <span className="mt-2 inline-block rounded-md bg-muted/40 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {cat.label}
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
