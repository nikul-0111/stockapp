import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { Button } from "../common/Button";

export function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-lg font-700 text-ledger-700">
          Quick<span className="text-accent">Stock</span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/catalog" className="hover:text-ledger-600">
            Catalog
          </Link>
          <Link to="/orders" className="hover:text-ledger-600">
            Orders
          </Link>
          <Link to="/cart" className="relative hover:text-ledger-600">
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-3 -top-2 rounded-full bg-accent px-1.5 text-[10px] font-mono text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-ink/60">Hi, {user.name.split(" ")[0]}</span>
              <Button variant="ghost" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button variant="primary">Log in</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
