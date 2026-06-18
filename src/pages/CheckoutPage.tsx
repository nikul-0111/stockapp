import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { DeliverySlot, DeliverySlotMap, PaymentMethod } from "../types";
import { fetchDeliverySlots, createOrder } from "../api/order.api";
import { DeliverySlotSelector } from "../components/order/DeliverySlotSelector";
import { Button } from "../components/common/Button";
import { Loader } from "../components/common/Loader";

const PAYMENT_METHODS: { value: PaymentMethod; label: string }[] = [
  { value: "COD", label: "Cash on delivery" },
  { value: "UPI", label: "UPI" },
  { value: "CARD", label: "Card" },
];

export function CheckoutPage() {
  const { items, itemsSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [slots, setSlots] = useState<DeliverySlotMap | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<DeliverySlot | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [isPlacing, setIsPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDeliverySlots().then(setSlots);
  }, []);

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const deliveryCharge = selectedSlot && slots ? slots[selectedSlot].flatFee : 0;
  const total = itemsSubtotal + deliveryCharge;

  async function handlePlaceOrder() {
    if (!selectedSlot) {
      setError("Pick a delivery slot to continue");
      return;
    }
    setError("");
    setIsPlacing(true);
    try {
      const order = await createOrder({
        items: items.map((i) => ({ productId: i.product._id, quantity: i.quantity })),
        deliverySlot: selectedSlot,
        paymentMethod,
      });
      clearCart();
      navigate(`/orders/${order._id}`);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Couldn't place the order, please try again");
    } finally {
      setIsPlacing(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl">Checkout</h1>

      <section>
        <h2 className="mb-3 font-display text-lg">How fast do you need this?</h2>
        {slots ? (
          <DeliverySlotSelector slots={slots} selected={selectedSlot} onSelect={setSelectedSlot} />
        ) : (
          <Loader label="Loading delivery slots" />
        )}
      </section>

      <section>
        <h2 className="mb-3 font-display text-lg">Payment method</h2>
        <div className="flex gap-3">
          {PAYMENT_METHODS.map((m) => (
            <button
              key={m.value}
              onClick={() => setPaymentMethod(m.value)}
              className={`rounded border px-4 py-2 text-sm ${
                paymentMethod === m.value ? "border-ledger-600 bg-ledger-50" : "border-line"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded border border-line bg-white p-4 shadow-card">
        <h2 className="mb-3 font-display text-lg">Order total</h2>
        <div className="flex flex-col gap-1 text-sm">
          <div className="flex justify-between">
            <span className="text-ink/60">Items subtotal</span>
            <span className="font-mono">₹{itemsSubtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/60">Delivery fee</span>
            <span className="font-mono">₹{deliveryCharge}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-line pt-2 font-semibold">
            <span>Total</span>
            <span className="font-mono">₹{total.toLocaleString("en-IN")}</span>
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <Button onClick={handlePlaceOrder} isLoading={isPlacing} className="mt-4 w-full">
          Place order
        </Button>
      </section>
    </div>
  );
}
