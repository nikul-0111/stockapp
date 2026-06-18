export function Loader({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-2 py-8 justify-center text-ink/60">
      <span className="h-3 w-3 animate-pulse rounded-full bg-ledger-400" />
      <span className="text-sm font-mono">{label}...</span>
    </div>
  );
}
