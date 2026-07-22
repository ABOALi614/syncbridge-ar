"use client";

import { motion } from "framer-motion";
import { ArrowLeft, UserPlus } from "lucide-react";
import Button from "./Button";
import BridgeVisual from "./BridgeVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-5 inline-flex items-center rounded-full border border-signal/20 bg-signal-50 px-3 py-1 text-xs font-semibold text-signal-700">
            وساطة عمل حر مُدارة
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.35] text-ink sm:text-5xl">
            نحن ندير المطورين.
            <br />
            وأنت تحصل على النتائج.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
            توقف عن إضاعة الوقت في التفاوض مع المستقلين. أرسل مشروعك،
            ونظام الضمان المُدار لدينا يضمن تسليمًا لا تشوبه شائبة.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/start-project" variant="primary" icon={<ArrowLeft size={16} />}>
              ابدأ مشروعك
            </Button>
            <Button href="/join-us" variant="secondary" icon={<UserPlus size={16} />}>
              قدّم كمطوّر
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-ink-400">
            <span>لا توسّع في النطاق</span>
            <span className="h-1 w-1 rounded-full bg-ink/20" />
            <span>ميزانيات محمية بالضمان</span>
            <span className="h-1 w-1 rounded-full bg-ink/20" />
            <span>مواهب تم فحصها فقط</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <BridgeVisual />
        </motion.div>
      </div>
    </section>
  );
}
