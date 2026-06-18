import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerShop } from "../../api/auth.api";
import { useAuth } from "../../hooks/useAuth";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";

export function RegisterPage() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    shopName: "",
    shopCategory: "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
  });

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const result = await registerShop({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        shopName: form.shopName,
        shopCategory: form.shopCategory,
        address: {
          line1: form.line1,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
      });
      setUser(result.user);
      navigate("/catalog");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Couldn't create your account");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg py-12">
      <h1 className="mb-1 text-2xl">Register your shop</h1>
      <p className="mb-6 text-sm text-ink/60">
        Set up once, then order stock with same-day delivery slots.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <Input label="Owner name" required value={form.name} onChange={update("name")} />
        <Input label="Phone" required value={form.phone} onChange={update("phone")} />
        <Input label="Email" type="email" required value={form.email} onChange={update("email")} />
        <Input
          label="Password"
          type="password"
          required
          minLength={6}
          value={form.password}
          onChange={update("password")}
        />
        <Input label="Shop name" required value={form.shopName} onChange={update("shopName")} />
        <Input
          label="Shop category"
          required
          placeholder="e.g. Kirana store"
          value={form.shopCategory}
          onChange={update("shopCategory")}
        />
        <Input
          label="Address line"
          required
          className="sm:col-span-2"
          value={form.line1}
          onChange={update("line1")}
        />
        <Input label="City" required value={form.city} onChange={update("city")} />
        <Input label="State" required value={form.state} onChange={update("state")} />
        <Input label="Pincode" required value={form.pincode} onChange={update("pincode")} />

        {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}

        <Button type="submit" isLoading={isLoading} className="sm:col-span-2">
          Create account
        </Button>
      </form>

      <p className="mt-4 text-sm text-ink/60">
        Already registered?{" "}
        <Link to="/login" className="text-ledger-600 underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
