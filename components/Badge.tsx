type Tone = "success" | "warning" | "neutral" | "progress";

const toneStyles: Record<Tone, string> = {
  success: "bg-signal-50 text-signal-700 border border-signal/20",
  warning: "bg-amber-50 text-amber-700 border border-amber-200",
  progress: "bg-blue-50 text-blue-700 border border-blue-200",
  neutral: "bg-ink/[0.04] text-ink-600 border border-ink/10",
};

export default function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${toneStyles[tone]}`}
    >
      {children}
    </span>
  );
}
