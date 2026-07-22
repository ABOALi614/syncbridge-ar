"use client";

import { motion } from "framer-motion";
import { ClipboardList, Users, Lock, PackageCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "الاستلام",
    description:
      "ترسل مشروعك عبر نموذج استلام قصير. نراجعه ونحوّله إلى نطاق ثابت ومكتوب.",
  },
  {
    step: "02",
    icon: Users,
    title: "المطابقة والتسعير",
    description:
      "نطابق نطاق مشروعك مع مطوّر تم فحصه يمتلك التقنيات المناسبة، ونحدد سعرًا ثابتًا — دون تخمين بالساعة.",
  },
  {
    step: "03",
    icon: Lock,
    title: "تمويل الضمان",
    description:
      "تموّل ميزانية المشروع في حساب الضمان. يتم تأكيد المطوّر ويبدأ العمل فورًا.",
  },
  {
    step: "04",
    icon: PackageCheck,
    title: "تسليم المراحل",
    description:
      "يتم تسليم العمل على شكل مراحل. توافق على كل مرحلة، تُصرف الأموال للمطوّر، ويتم تسليم الكود النهائي.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            كيف يعمل
          </h2>
          <p className="mt-4 text-ink-600">
            أربع خطوات من فكرة أولية إلى برنامج جاهز ومُسلَّم.
          </p>
        </div>

        <div className="relative mt-16">
          {/* الخط الزمني: على الجوال يظهر في أقصى اليمين، وفي الشاشات الكبيرة يبقى في المنتصف */}
          <div className="absolute right-6 top-0 hidden h-full w-px bg-ink/10 md:right-auto md:left-1/2 md:block" />

          <div className="space-y-10 md:space-y-0">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative flex items-start gap-6 md:mb-14 md:w-1/2 ${
                  i % 2 === 0
                    ? "md:pl-12 md:text-left"
                    : "md:mr-auto md:pr-12"
                }`}
              >
                <div
                  className={`flex h-12 w-12 flex-none items-center justify-center rounded-full border-2 border-signal bg-white text-signal shadow-soft md:absolute md:top-0 ${
                    i % 2 === 0 ? "md:-left-6" : "md:-right-6"
                  }`}
                >
                  <s.icon size={20} />
                </div>
                <div className={i % 2 === 0 ? "md:w-full" : "md:w-full"}>
                  <span className="text-xs font-bold text-signal">
                    الخطوة {s.step}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
