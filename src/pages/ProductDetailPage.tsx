import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { fetchProductById } from "../api/product.api";
import { Loader } from "../components/common/Loader";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { useCart } from "../hooks/useCart";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchProductById(id)
      .then(setProduct)
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <Loader label="Loading product" />;
  if (!product) return <p className="text-sm text-ink/60">Product not found.</p>;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div className="flex aspect-square items-center justify-center rounded border border-line bg-ledger-50 font-mono text-sm text-ink/40">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          "No image"
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl">{product.name}</h1>
          <p className="font-mono text-xs text-ink/40">SKU {product.sku}</p>
        </div>

        <Badge
          label={product.stock === 0 ? "Out of stock" : `${product.stock} ${product.unit} in stock`}
          tone={product.stock === 0 ? "warning" : "success"}
        />

        <p className="text-sm text-ink/70">{product.description}</p>

        <p className="font-mono text-3xl font-semibold text-ledger-700">
          ₹{product.price.toLocaleString("en-IN")}{" "}
          <span className="text-sm font-normal text-ink/50">/ {product.unit}</span>
        </p>

        <div className="flex items-center gap-3">
          <label htmlFor="qty" className="text-sm font-medium">
            Quantity
          </label>
          <input
            id="qty"
            type="number"
            min={1}
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-20 rounded border border-line px-2 py-1 font-mono text-sm"
          />
        </div>

        <div className="flex gap-3">
          <Button
            disabled={product.stock === 0}
            onClick={() => addItem(product, quantity)}
            className="flex-1"
          >
            Add to cart
          </Button>
          <Button
            variant="secondary"
            disabled={product.stock === 0}
            onClick={() => {
              addItem(product, quantity);
              navigate("/cart");
            }}
            className="flex-1"
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  );
}
