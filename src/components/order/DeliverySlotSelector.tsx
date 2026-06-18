import { DeliverySlot, DeliverySlotMap } from "../../types";

interface Props {
  slots: DeliverySlotMap;
  selected: DeliverySlot | null;
  onSelect: (slot: DeliverySlot) => void;
}

const SLOT_ORDER: DeliverySlot[] = ["1hr", "2hr", "5hr"];

// Signature visual for the app: each option reads like a torn ticket stub
// rather than a generic pill button, because picking the delivery window is
// the one decision this whole product exists to make easy.
const slotTone: Record<DeliverySlot, { ring: string; dot: string; fillPct: string }> = {
  "1hr": { ring: "border-accent", dot: "bg-accent", fillPct: "100%" },
  "2hr": { ring: "border-warning", dot: "bg-warning", fillPct: "66%" },
  "5hr": { ring: "border-ledger-400", dot: "bg-ledger-400", fillPct: "33%" },
};

export function DeliverySlotSelector({ slots, selected, onSelect }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {SLOT_ORDER.map((slot) => {
        const config = slots[slot];
        const tone = slotTone[slot];
        const isSelected = selected === slot;

        return (
          <button
            key={slot}
            type="button"
            onClick={() => onSelect(slot)}
            aria-pressed={isSelected}
            className={`relative flex flex-col gap-2 rounded-md border-2 bg-white p-4 text-left transition-all ${
              isSelected ? tone.ring : "border-line"
            } ${isSelected ? "shadow-card" : ""}`}
            style={{
              backgroundImage:
                "radial-gradient(circle at 0 50%, transparent 6px, white 6.5px), radial-gradient(circle at 100% 50%, transparent 6px, white 6.5px)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} aria-hidden />
              <span className="font-mono text-[11px] uppercase tracking-wide text-ink/40">
                Slot
              </span>
            </div>

            <span className="font-display text-lg font-semibold text-ink">
              {config.etaHours}-hour
            </span>
            <span className="text-xs text-ink/60">{config.label}</span>

            {/* perforated divider, ticket-stub signature */}
            <div className="my-1 border-t border-dashed border-line" />

            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-medium text-ledger-700">
                +₹{config.flatFee}
              </span>
              <span className="text-[11px] font-mono text-ink/40">delivery fee</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
