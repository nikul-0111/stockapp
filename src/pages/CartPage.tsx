import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { CartItem } from "../components/cart/CartItem";
import { Button } from "../components/common/Button";

export function CartPage() {
  const { items, itemsSubtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg text-ink/60">Your cart is empty.</p>
        <Link to="/catalog" className="mt-2 inline-block text-ledger-600 underline">
          Browse the catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-3">
      <div className="sm:col-span-2">
        <h1 className="mb-4 text-2xl">Your cart</h1>
        <div className="rounded border border-line bg-white px-4">
          {items.map((item) => (
            <CartItem key={item.product._id} item={item} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded border border-line bg-white p-4 shadow-card">
        <h2 className="font-display text-lg">Order summary</h2>
        <div className="flex justify-between text-sm">
          <span className="text-ink/60">Items subtotal</span>
          <span className="font-mono">₹{itemsSubtotal.toLocaleString("en-IN")}</span>
        </div>
        <p className="text-xs text-ink/50">Delivery fee is added at checkout based on your slot.</p>
        <Button onClick={() => navigate("/checkout")}>Proceed to checkout</Button>
      </div>
    </div>
  );
}
