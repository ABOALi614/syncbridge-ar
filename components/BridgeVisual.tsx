"use client";

import { motion } from "framer-motion";
import { ShieldCheck, User, Code2, CheckCircle2 } from "lucide-react";

export default function BridgeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="relative flex items-center justify-between">
        {/* Client node (يظهر في الجهة اليمنى تلقائيًا مع RTL) */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="z-10 flex w-28 flex-col items-center gap-2 rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink/[0.05] text-ink">
            <User size={18} />
          </span>
          <span className="text-xs font-semibold text-ink">العميل</span>
        </motion.div>

        {/* Connector line */}
        <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2">
          <div className="relative mx-14 h-px bg-ink/10">
            <motion.div
              className="absolute inset-0 h-px bg-signal"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ transformOrigin: "right" }}
            />
          </div>
        </div>

        {/* Escrow node (center, signature) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex h-16 w-16 animate-pulse-line items-center justify-center rounded-full border-2 border-signal bg-white shadow-soft">
            <ShieldCheck size={26} className="text-signal" strokeWidth={2.25} />
          </div>
        </motion.div>

        {/* Developer node (يظهر في الجهة اليسرى تلقائيًا مع RTL) */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="z-10 flex w-28 flex-col items-center gap-2 rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink/[0.05] text-ink">
            <Code2 size={18} />
          </span>
          <span className="text-xs font-semibold text-ink">المطوّر</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-10 flex items-center justify-center gap-2 rounded-lg border border-signal/20 bg-signal-50 px-4 py-3 text-sm font-medium text-signal-700"
      >
        <CheckCircle2 size={16} />
        الأموال محفوظة في الضمان حتى الموافقة على المرحلة
      </motion.div>
    </div>
  );
}
