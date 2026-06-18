import { OrderStatus } from "../../types";

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: "pending", label: "Placed" },
  { key: "confirmed", label: "Confirmed" },
  { key: "packed", label: "Packed" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
];

export function OrderStatusTimeline({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return <p className="font-mono text-sm text-red-600">This order was cancelled.</p>;
  }

  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <ol className="flex items-center justify-between">
      {STEPS.map((step, i) => {
        const isDone = i <= currentIndex;
        return (
          <li key={step.key} className="flex flex-1 flex-col items-center gap-1 text-center">
            <div className="flex w-full items-center">
              {i !== 0 && (
                <div className={`h-0.5 flex-1 ${isDone ? "bg-ledger-600" : "bg-line"}`} />
              )}
              <span
                className={`mx-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-mono ${
                  isDone ? "bg-ledger-600 text-white" : "border border-line bg-white text-ink/40"
                }`}
              >
                {i + 1}
              </span>
              {i !== STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 ${i < currentIndex ? "bg-ledger-600" : "bg-line"}`}
                />
              )}
            </div>
            <span className={`text-xs ${isDone ? "text-ink" : "text-ink/40"}`}>{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
