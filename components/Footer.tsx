import Link from "next/link";
import { GitBranch } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-ink/[0.06] bg-white">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-signal">
            <GitBranch size={16} strokeWidth={2.5} />
          </span>
          <span className="text-base">سينك بريدج</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink-600">
          <Link href="/start-project" className="hover:text-ink">
            ابدأ مشروعًا
          </Link>
          <Link href="/join-us" className="hover:text-ink">
            للمطورين
          </Link>
          <Link href="/admin" className="hover:text-ink">
            لوحة الإدارة
          </Link>
        </div>

        <p className="text-sm text-ink-400">
          © {new Date().getFullYear()} سينك بريدج. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
