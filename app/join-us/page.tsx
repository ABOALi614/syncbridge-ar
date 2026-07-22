"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, Github, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import Button from "@/components/Button";

const stackOptions = [
  "React",
  "Next.js",
  "Vue",
  "Node.js",
  "Python",
  "FastAPI",
  "Django",
  "PostgreSQL",
  "TypeScript",
];

const perks = [
  "نتولى التواصل مع العملاء والتفاوض على النطاق",
  "دفعة مضمونة محفوظة في الضمان قبل أن تبدأ",
  "تدفق مستمر من المشاريع محددة النطاق وثابتة السعر",
];

export default function JoinUsPage() {
  const [name, setName] = useState("");
  const [github, setGithub] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [stack, setStack] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleStack = (option: string) => {
    setStack((prev) =>
      prev.includes(option)
        ? prev.filter((t) => t !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-canvas py-16">
        <div className="container-page grid max-w-5xl gap-12 md:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-ink sm:text-4xl">
              تخطَّ البحث عن العملاء.
              <br />
              فقط اكتب الكود.
            </h1>
            <p className="mt-4 text-ink-600">
              نتولى تحديد النطاق، والتعامل مع صعوبات العملاء، وتحصيل
              المدفوعات. أنت تركّز على كتابة كود جيد وتحصل على أجرك، بشكل
              مضمون.
            </p>

            <ul className="mt-8 space-y-4">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-ink-600">
                  <CheckCircle2 size={18} className="mt-0.5 flex-none text-signal" />
                  {perk}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {!submitted ? (
              <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-ink">
                      الاسم الكامل
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اسمك"
                      className="mt-2 w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-400/70 focus:border-signal"
                    />
                  </div>

                  <div>
                    <p className="block text-sm font-semibold text-ink">التقنيات المستخدمة</p>
                    <p className="mt-1 text-xs text-ink-400">
                      اختر كل تقنية تشعر بالثقة في استخدامها للإنتاج الفعلي.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {stackOptions.map((option) => {
                        const active = stack.includes(option);
                        return (
                          <button
                            type="button"
                            key={option}
                            onClick={() => toggleStack(option)}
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

                  <div>
                    <label htmlFor="github" className="block text-sm font-semibold text-ink">
                      رابط GitHub
                    </label>
                    <div className="mt-2 flex items-center rounded-lg border border-ink/15 bg-white px-4 focus-within:border-signal">
                      <Github size={16} className="text-ink-400" />
                      <input
                        id="github"
                        type="url"
                        dir="ltr"
                        required
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        placeholder="github.com/yourusername"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-ink-400/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="portfolio" className="block text-sm font-semibold text-ink">
                      رابط معرض الأعمال
                    </label>
                    <div className="mt-2 flex items-center rounded-lg border border-ink/15 bg-white px-4 focus-within:border-signal">
                      <Globe size={16} className="text-ink-400" />
                      <input
                        id="portfolio"
                        type="url"
                        dir="ltr"
                        value={portfolio}
                        onChange={(e) => setPortfolio(e.target.value)}
                        placeholder="yourportfolio.com"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-ink-400/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="primary" fullWidth icon={<ArrowLeft size={16} />}>
                    قدّم كمطوّر
                  </Button>
                </form>
              </Card>
            ) : (
              <Card className="flex flex-col items-center py-14 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal-50 text-signal">
                  <CheckCircle2 size={28} />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-ink">
                  تم استلام الطلب
                </h2>
                <p className="mt-2 max-w-sm text-ink-600">
                  شكرًا لك{name ? `، ${name}` : ""} — نراجع كل طلب يدويًا.
                  سنتواصل معك بمجرد فحص ملفك الشخصي.
                </p>
                <div className="mt-8">
                  <Button href="/" variant="secondary">
                    العودة إلى الرئيسية
                  </Button>
                </div>
              </Card>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
