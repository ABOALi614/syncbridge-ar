import Badge from "@/components/Badge";
import type { Project, ProjectStatus } from "@/lib/mockData";

const statusTone: Record<ProjectStatus, "success" | "warning" | "neutral" | "progress"> = {
  "بانتظار الضمان": "warning",
  "قيد التنفيذ": "progress",
  "بانتظار تحديد النطاق": "neutral",
  "تم التسليم": "success",
  "مراجعة المرحلة": "progress",
};

export default function ProjectsTable({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-ink/[0.06] bg-white p-10 text-center text-sm text-ink-400">
        لا توجد مشاريع في هذا العرض بعد.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-ink/[0.06] bg-white shadow-card">
      <table className="w-full text-right text-sm">
        <thead>
          <tr className="border-b border-ink/[0.06] bg-ink/[0.02] text-xs text-ink-400">
            <th className="px-5 py-3.5 font-semibold">المشروع</th>
            <th className="px-5 py-3.5 font-semibold">العميل</th>
            <th className="px-5 py-3.5 font-semibold">المطوّر</th>
            <th className="px-5 py-3.5 font-semibold">الميزانية</th>
            <th className="px-5 py-3.5 font-semibold">الحالة</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr
              key={p.id}
              className="border-b border-ink/[0.05] last:border-0 hover:bg-ink/[0.015]"
            >
              <td className="px-5 py-4">
                <div className="font-medium text-ink">{p.name}</div>
                <div className="text-xs text-ink-400">{p.id} · {p.tech.join(", ")}</div>
              </td>
              <td className="px-5 py-4 text-ink-600">{p.client}</td>
              <td className="px-5 py-4 text-ink-600">{p.developer ?? "—"}</td>
              <td className="px-5 py-4 font-medium text-ink">{p.budget}</td>
              <td className="px-5 py-4">
                <Badge tone={statusTone[p.status]}>{p.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
