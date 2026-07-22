"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Card from "./Card";
import Button from "./Button";

const tiers = [
  {
    name: "إصلاح صغير",
    range: "500 – 1,000 دولار",
    fit: "إصلاح الأخطاء، ميزات صغيرة، بناء صفحة واحدة",
    features: ["مرحلة واحدة", "وثيقة نطاق ثابتة", "حماية الضمان"],
  },
  {
    name: "بناء كامل",
    range: "1,000 – 3,000 دولار",
    fit: "منتجات أولية، لوحات تحكم، تكاملات",
    features: [
      "حتى 4 مراحل",
      "وثيقة نطاق ثابتة",
      "حماية الضمان",
      "مطوّر مخصص تمت مطابقته",
    ],
    highlighted: true,
  },
  {
    name: "نطاق مخصص",
    range: "3,000 دولار فأكثر",
    fit: "منصات متعددة الميزات، عمل مستمر",
    features: [
      "خطة مراحل مخصصة",
      "وثيقة نطاق ثابتة",
      "حماية الضمان",
      "مطابقة ذات أولوية",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            تسعير بسيط قائم على النطاق
          </h2>
          <p className="mt-4 text-ink-600">
            أنت تدفع مقابل نطاق ثابت، وليس مقابل ساعات عمل. تشمل كل فئة
            حماية ضمان كاملة.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                className={`flex h-full flex-col ${
                  tier.highlighted ? "border-signal/40 ring-1 ring-signal/30" : ""
                }`}
              >
                <h3 className="text-lg font-semibold text-ink">{tier.name}</h3>
                <p className="mt-1 text-2xl font-bold text-ink">{tier.range}</p>
                <p className="mt-2 text-sm text-ink-600">{tier.fit}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-600">
                      <Check size={16} className="flex-none text-signal" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button
                    href="/start-project"
                    variant={tier.highlighted ? "primary" : "secondary"}
                    fullWidth
                  >
                    ابدأ مشروعك
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
