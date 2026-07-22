"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, GitBranch } from "lucide-react";
import Button from "./Button";

const links = [
  { href: "/#how-it-works", label: "كيف يعمل" },
  { href: "/#pricing", label: "الأسعار" },
  { href: "/join-us", label: "للمطورين" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-canvas/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-signal">
            <GitBranch size={18} strokeWidth={2.5} />
          </span>
          <span className="text-lg">سينك بريدج</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-600 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="/start-project" variant="primary">
            ابدأ مشروعًا
          </Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="تبديل القائمة"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/[0.06] bg-canvas px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-600"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/start-project" variant="primary" fullWidth>
              ابدأ مشروعًا
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
