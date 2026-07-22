"use client";

import Link from "next/link";
import { LayoutGrid, Clock, Users2, GitBranch } from "lucide-react";

export type AdminView = "active" | "pending" | "dev";

interface SidebarProps {
  active: AdminView;
  onChange: (view: AdminView) => void;
  counts: Record<AdminView, number>;
}

const items: { id: AdminView; label: string; icon: typeof LayoutGrid }[] = [
  { id: "active", label: "المشاريع النشطة", icon: LayoutGrid },
  { id: "pending", label: "بانتظار تحديد النطاق", icon: Clock },
  { id: "dev", label: "طلبات المطورين", icon: Users2 },
];

export default function Sidebar({ active, onChange, counts }: SidebarProps) {
  return (
    <aside className="flex w-full flex-col gap-1 bg-ink px-4 py-6 md:h-screen md:w-64 md:flex-none">
      <Link href="/" className="mb-8 flex items-center gap-2 px-2 font-bold text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-signal">
          <GitBranch size={18} strokeWidth={2.5} />
        </span>
        <span className="text-lg">سينك بريدج</span>
      </Link>

      <p className="px-2 pb-2 text-xs font-semibold text-white/40">
        عرض المدير
      </p>

      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span className="flex items-center gap-3">
              <item.icon size={17} />
              {item.label}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive ? "bg-signal/20 text-signal" : "bg-white/10 text-white/50"
              }`}
            >
              {counts[item.id]}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
