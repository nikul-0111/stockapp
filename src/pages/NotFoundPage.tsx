import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-4xl text-ledger-700">404</p>
      <p className="mt-2 text-ink/60">That page doesn't exist.</p>
      <Link to="/" className="mt-4 inline-block text-ledger-600 underline">
        Back to home
      </Link>
    </div>
  );
}
