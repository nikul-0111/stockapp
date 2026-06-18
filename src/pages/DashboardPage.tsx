import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Order } from "../types";
import { fetchMyOrders } from "../api/order.api";
import { Loader } from "../components/common/Loader";
import { Badge } from "../components/common/Badge";
import { useAuth } from "../hooks/useAuth";

const statusTone: Record<string, "neutral" | "success" | "warning" | "accent"> = {
  pending: "warning",
  confirmed: "accent",
  packed: "accent",
  out_for_delivery: "accent",
  delivered: "success",
  cancelled: "neutral",
};

export function DashboardPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders()
      .then(setOrders)
      .finally(() => setIsLoading(false));
  }, []);

  const monthSpend = orders
    .filter((o) => new Date(o.createdAt).getMonth() === new Date().getMonth())
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const activeOrders = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl">Welcome back{user ? `, ${user.name.split(" ")[0]}` : ""}</h1>
        <p className="text-sm text-ink/60">Here's what's moving for your shop today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded border border-line bg-white p-4 shadow-card">
          <p className="font-mono text-xs uppercase text-ink/40">This month's spend</p>
          <p className="mt-1 font-display text-2xl text-ledger-700">
            ₹{monthSpend.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded border border-line bg-white p-4 shadow-card">
          <p className="font-mono text-xs uppercase text-ink/40">Active orders</p>
          <p className="mt-1 font-display text-2xl text-ledger-700">{activeOrders.length}</p>
        </div>
        <div className="rounded border border-line bg-white p-4 shadow-card">
          <p className="font-mono text-xs uppercase text-ink/40">Total orders placed</p>
          <p className="mt-1 font-display text-2xl text-ledger-700">{orders.length}</p>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg">Upcoming deliveries</h2>
          <Link to="/orders" className="text-sm text-ledger-600 underline">
            View all orders
          </Link>
        </div>

        {isLoading ? (
          <Loader label="Loading orders" />
        ) : activeOrders.length === 0 ? (
          <p className="rounded border border-dashed border-line p-6 text-center text-sm text-ink/50">
            Nothing pending right now.{" "}
            <Link to="/catalog" className="text-ledger-600 underline">
              Browse the catalog
            </Link>{" "}
            to place an order.
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-line rounded border border-line bg-white">
            {activeOrders.slice(0, 5).map((order) => (
              <Link
                key={order._id}
                to={`/orders/${order._id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-ledger-50"
              >
                <div>
                  <p className="font-mono text-sm">{order.orderNumber}</p>
                  <p className="text-xs text-ink/50">{order.items.length} item(s)</p>
                </div>
                <Badge label={order.status.replace(/_/g, " ")} tone={statusTone[order.status]} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
