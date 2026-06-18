import { Product } from "../../types";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { useCart } from "../../hooks/useCart";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const isLowStock = product.stock > 0 && product.stock <= 10;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="flex flex-col gap-3 rounded border border-line bg-white p-4 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-ink">{product.name}</h3>
        {isOutOfStock ? (
          <Badge label="Out of stock" tone="warning" />
        ) : isLowStock ? (
          <Badge label={`Only ${product.stock} left`} tone="accent" />
        ) : (
          <Badge label="In stock" tone="success" />
        )}
      </div>

      <p className="line-clamp-2 text-sm text-ink/60">{product.description}</p>

      <div className="flex items-center justify-between text-sm">
        <span className="font-mono text-xs text-ink/50">SKU {product.sku}</span>
        <span className="font-mono text-xs text-ink/50">per {product.unit}</span>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3">
        <span className="font-mono text-lg font-semibold text-ledger-700">
          ₹{product.price.toLocaleString("en-IN")}
        </span>
        <Button
          variant="primary"
          disabled={isOutOfStock}
          onClick={() => addItem(product)}
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
}
