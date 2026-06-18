import { CartItem as CartItemType } from "../../types";
import { useCart } from "../../hooks/useCart";
import { Button } from "../common/Button";

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();
  const lineTotal = item.product.price * item.quantity;

  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-4">
      <div className="flex-1">
        <p className="font-medium text-ink">{item.product.name}</p>
        <p className="font-mono text-xs text-ink/50">
          ₹{item.product.price} / {item.product.unit}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          aria-label="Decrease quantity"
          onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
          className="h-7 w-7 rounded border border-line text-sm hover:bg-ledger-50"
        >
          −
        </button>
        <span className="w-8 text-center font-mono text-sm">{item.quantity}</span>
        <button
          aria-label="Increase quantity"
          onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
          disabled={item.quantity >= item.product.stock}
          className="h-7 w-7 rounded border border-line text-sm hover:bg-ledger-50 disabled:opacity-40"
        >
          +
        </button>
      </div>

      <span className="w-20 text-right font-mono text-sm font-semibold text-ledger-700">
        ₹{lineTotal.toLocaleString("en-IN")}
      </span>

      <Button variant="ghost" onClick={() => removeItem(item.product._id)}>
        Remove
      </Button>
    </div>
  );
}
