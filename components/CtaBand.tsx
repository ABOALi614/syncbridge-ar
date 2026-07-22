import { ArrowLeft } from "lucide-react";
import Button from "./Button";

export default function CtaBand() {
  return (
    <section className="bg-ink py-20">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl text-3xl font-bold text-white sm:text-4xl">
          هل أنت مستعد لتسليم مشروعك دون أي عناء؟
        </h2>
        <p className="max-w-lg text-ink-400">
          أرسل طلب تحديد نطاق مجاني. لا حاجة للدفع حتى تتم مطابقة مشروعك
          ويصبح جاهزًا للبدء.
        </p>
        <Button href="/start-project" variant="primary" icon={<ArrowLeft size={16} />}>
          ابدأ مشروعك
        </Button>
      </div>
    </section>
  );
}
