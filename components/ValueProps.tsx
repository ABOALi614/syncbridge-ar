"use client";

import { motion } from "framer-motion";
import { FileCheck2, ShieldCheck, BadgeCheck } from "lucide-react";
import Card from "./Card";

const props = [
  {
    icon: FileCheck2,
    title: "تحديد نطاق واضح",
    description:
      "يتم تقسيم كل مشروع إلى نطاق ثابت ومكتوب قبل كتابة أي سطر من الكود. لا طلبات مفاجئة، ولا توسّع في النطاق.",
  },
  {
    icon: ShieldCheck,
    title: "حماية الضمان",
    description:
      "تُحفظ ميزانيتك بأمان ولا تُصرف إلا بعد الموافقة على المراحل. يحصل المطورون على أجورهم، ويحصل العملاء على النتائج.",
  },
  {
    icon: BadgeCheck,
    title: "مواهب متوسطة المستوى تم فحصها",
    description:
      "يتم فحص كل مطوّر بناءً على خبرة تسليم حقيقية — وليس فقط السيرة الذاتية. أنت تعمل مع أشخاص ينجزون فعليًا.",
  },
];

export default function ValueProps() {
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            مصمم لإزالة المخاطر من التطوير الحر
          </h2>
          <p className="mt-4 text-ink-600">
            سينك بريدج تقف بينك وبين المطوّر، حتى لا يفوتك أي شيء.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {props.map((prop, i) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal-50 text-signal">
                  <prop.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {prop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {prop.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
