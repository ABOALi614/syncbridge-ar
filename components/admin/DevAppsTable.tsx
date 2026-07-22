import Badge from "@/components/Badge";
import type { DevApplication } from "@/lib/mockData";

const statusTone: Record<DevApplication["status"], "success" | "warning" | "neutral" | "progress"> = {
  "جديد": "neutral",
  "قيد التقييم": "progress",
  "مقبول": "success",
  "مرفوض": "warning",
};

export default function DevAppsTable({ apps }: { apps: DevApplication[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/[0.06] bg-white shadow-card">
      <table className="w-full text-right text-sm">
        <thead>
          <tr className="border-b border-ink/[0.06] bg-ink/[0.02] text-xs text-ink-400">
            <th className="px-5 py-3.5 font-semibold">المتقدم</th>
            <th className="px-5 py-3.5 font-semibold">التقنيات</th>
            <th className="px-5 py-3.5 font-semibold">GitHub</th>
            <th className="px-5 py-3.5 font-semibold">الحالة</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((a) => (
            <tr
              key={a.id}
              className="border-b border-ink/[0.05] last:border-0 hover:bg-ink/[0.015]"
            >
              <td className="px-5 py-4">
                <div className="font-medium text-ink">{a.name}</div>
                <div className="text-xs text-ink-400">{a.id}</div>
              </td>
              <td className="px-5 py-4 text-ink-600">{a.stack.join(", ")}</td>
              <td className="px-5 py-4 text-ink-600">{a.github}</td>
              <td className="px-5 py-4">
                <Badge tone={statusTone[a.status]}>{a.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
