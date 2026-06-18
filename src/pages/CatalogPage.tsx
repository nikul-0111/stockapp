import { useEffect, useState } from "react";
import { Category, Product } from "../types";
import { fetchProducts } from "../api/product.api";
import { fetchCategories } from "../api/category.api";
import { ProductCard } from "../components/product/ProductCard";
import { Input } from "../components/common/Input";
import { Loader } from "../components/common/Loader";

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const timeout = setTimeout(() => {
      fetchProducts({ search, category: activeCategory || undefined })
        .then((res) => setProducts(res.products))
        .finally(() => setIsLoading(false));
    }, 300); // debounce search input so we don't fire a request on every keystroke
    return () => clearTimeout(timeout);
  }, [search, activeCategory]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl">Catalog</h1>
        <p className="text-sm text-ink/60">Live stock, updated in real time.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-72"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("")}
            className={`rounded-sm border px-3 py-1 text-xs font-mono ${
              activeCategory === "" ? "border-ledger-600 bg-ledger-50" : "border-line"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              onClick={() => setActiveCategory(c._id)}
              className={`rounded-sm border px-3 py-1 text-xs font-mono ${
                activeCategory === c._id ? "border-ledger-600 bg-ledger-50" : "border-line"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Loader label="Fetching products" />
      ) : products.length === 0 ? (
        <p className="rounded border border-dashed border-line p-8 text-center text-sm text-ink/50">
          No products match that search.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
