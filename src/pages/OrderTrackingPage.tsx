import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Order } from "../types";
import { fetchOrderById } from "../api/order.api";
import { Loader } from "../components/common/Loader";
import { OrderStatusTimeline } from "../components/order/OrderStatusTimeline";

export function OrderTrackingPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchOrderById(id)
      .then(setOrder)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <Loader label="Loading order" />;
  if (!order) return <p className="text-sm text-ink/60">Order not found.</p>;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl">Order {order.orderNumber}</h1>
        <p className="text-sm text-ink/60">
          Placed {new Date(order.createdAt).toLocaleString("en-IN")}
        </p>
      </div>

      <section className="rounded border border-line bg-white p-6 shadow-card">
        <OrderStatusTimeline status={order.status} />
      </section>

      <section className="rounded border border-line bg-white p-4 shadow-card">
        <h2 className="mb-3 font-display text-lg">Items</h2>
        <div className="flex flex-col divide-y divide-line">
          {order.items.map((item) => (
            <div key={item.product} className="flex justify-between py-2 text-sm">
              <span>
                {item.name} × {item.quantity} {item.unit}
              </span>
              <span className="font-mono">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-1 border-t border-line pt-3 text-sm">
          <div className="flex justify-between">
            <span className="text-ink/60">Items subtotal</span>
            <span className="font-mono">₹{order.itemsSubtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/60">Delivery fee ({order.deliverySlot})</span>
            <span className="font-mono">₹{order.deliveryCharge}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="font-mono">₹{order.totalAmount.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </section>

      <section className="rounded border border-line bg-white p-4 shadow-card text-sm">
        <h2 className="mb-2 font-display text-lg">Delivery address</h2>
        <p className="text-ink/70">
          {order.deliveryAddress.line1}, {order.deliveryAddress.city}, {order.deliveryAddress.state}{" "}
          - {order.deliveryAddress.pincode}
        </p>
      </section>
    </div>
  );
}
