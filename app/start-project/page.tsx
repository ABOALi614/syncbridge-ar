"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Info, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import Button from "@/components/Button";

const budgetRanges = [
  "أقل من 500 دولار",
  "500 – 1,000 دولار",
  "1,000 – 3,000 دولار",
  "3,000 – 10,000 دولار",
  "أكثر من 10,000 دولار",
];

const techOptions = [
  "React",
  "Next.js",
  "Vue",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "TypeScript",
  "أخرى / غير متأكد",
];

export default function StartProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState(budgetRanges[1]);
  const [tech, setTech] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleTech = (option: string) => {
    setTech((prev) =>
      prev.includes(option)
        ? prev.filter((t) => t !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // MVP mock: no backend call, just move to the confirmation state.
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-canvas py-16">
        <div className="container-page max-w-2xl">
          {!submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-bold text-ink">
                ابدأ مشروعك
              </h1>
              <p className="mt-3 text-ink-600">
                أخبرنا بما تحتاج بناءه. سنحوّله إلى نطاق ثابت ونطابقك مع
                مطوّر تم فحصه.
              </p>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-signal/20 bg-signal-50 p-3 text-sm text-signal-700">
                <Info size={16} className="mt-0.5 flex-none" />
                <span>
                  هذا طلب تحديد نطاق مجاني. لا حاجة للدفع بعد.
                </span>
              </div>

              <Card className="mt-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="title"
                      className="block text-sm font-semibold text-ink"
                    >
                      عنوان المشروع
                    </label>
                    <input
                      id="title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="مثال: لوحة تحكم المخزون الداخلي"
                      className="mt-2 w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-400/70 focus:border-signal"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-semibold text-ink"
                    >
                      وصف المشروع
                    </label>
                    <textarea
                      id="description"
                      required
                      rows={5}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="ما الذي يجب أن يفعله المشروع؟ من سيستخدمه؟ هل هناك مواعيد نهائية؟"
                      className="mt-2 w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-400/70 focus:border-signal"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-semibold text-ink"
                    >
                      الميزانية المتوقعة
                    </label>
                    <select
                      id="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink focus:border-signal"
                    >
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="block text-sm font-semibold text-ink">
                      التقنيات المفضلة
                    </p>
                    <p className="mt-1 text-xs text-ink-400">
                      اختر ما ينطبق — أو اتركه فارغًا إذا لم تكن متأكدًا.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {techOptions.map((option) => {
                        const active = tech.includes(option);
                        return (
                          <button
                            type="button"
                            key={option}
                            onClick={() => toggleTech(option)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-signal bg-signal-50 text-signal-700"
                                : "border-ink/15 bg-white text-ink-600 hover:border-ink/30"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    icon={<ArrowLeft size={16} />}
                  >
                    إرسال طلب تحديد النطاق
                  </Button>
                </form>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="flex flex-col items-center py-14 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal-50 text-signal">
                  <CheckCircle2 size={28} />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-ink">
                  تم استلام الطلب
                </h2>
                <p className="mt-2 max-w-sm text-ink-600">
                  فريقنا يراجع الآن &quot;{title || "مشروعك"}&quot;. سنتواصل
                  معك بنطاق ثابت ومطوّر مطابق خلال يوم إلى يومي عمل.
                </p>
                <div className="mt-8">
                  <Button href="/" variant="secondary">
                    العودة إلى الرئيسية
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
