interface BadgeProps {
  label: string;
  tone?: "neutral" | "success" | "warning" | "accent";
}

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-ledger-50 text-ledger-700",
  success: "bg-green-50 text-success",
  warning: "bg-amber-50 text-warning",
  accent: "bg-accent-50 text-accent-600",
};

export function Badge({ label, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-sm px-2 py-0.5 text-xs font-mono uppercase tracking-wide ${toneClasses[tone]}`}
    >
      {label}
    </span>
  );
}
