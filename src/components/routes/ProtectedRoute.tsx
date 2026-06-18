import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Loader } from "../common/Loader";

// Gate for any route a logged-out visitor should never reach (cart, checkout,
// orders, dashboard). Redirects to /login while preserving nothing fancy -
// keeping this simple is deliberate; add a `from` redirect param if needed later.
export function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <Loader label="Checking your session" />;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
