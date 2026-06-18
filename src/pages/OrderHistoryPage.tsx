import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Order } from "../types";
import { fetchMyOrders } from "../api/order.api";
import { Loader } from "../components/common/Loader";
import { Badge } from "../components/common/Badge";

const statusTone: Record<string, "neutral" | "success" | "warning" | "accent"> = {
  pending: "warning",
  confirmed: "accent",
  packed: "accent",
  out_for_delivery: "accent",
  delivered: "success",
  cancelled: "neutral",
};

export function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders()
      .then(setOrders)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <Loader label="Loading your orders" />;

  if (orders.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg text-ink/60">No orders yet.</p>
        <Link to="/catalog" className="mt-2 inline-block text-ledger-600 underline">
          Place your first order
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl">Order history</h1>
      <div className="flex flex-col divide-y divide-line rounded border border-line bg-white">
        {orders.map((order) => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 hover:bg-ledger-50"
          >
            <div>
              <p className="font-mono text-sm">{order.orderNumber}</p>
              <p className="text-xs text-ink/50">
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}{" "}
                · {order.items.length} item(s) · {order.deliverySlot} slot
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>
              <Badge label={order.status.replace(/_/g, " ")} tone={statusTone[order.status]} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
