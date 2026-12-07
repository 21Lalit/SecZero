"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { Input, Select, Button } from "@/components/ui/primitives";
import { ProductCard } from "@/components/ecommerce/product-card";
import { categories, products } from "./data";
import Link from "next/link";
export function Browse({ category }: { category?: string }) {
  const params = useSearchParams(),
    path = usePathname(),
    router = useRouter();
  const q = params.get("q") || "",
    sort = params.get("sort") || "featured",
    stock = params.get("stock") || "",
    group = category || params.get("category") || "";
  function update(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    window.history.replaceState(null, "", path + (next.size ? "?" + next : ""));
  }
  const rows = products
    .filter(
      (p) =>
        (!group || p.category === group) &&
        (!stock || (stock === "available" ? p.stock > 0 : p.stock === 0)) &&
        [
          p.name,
          p.description,
          p.kind,
          categories.find((c) => c.slug === p.category)?.label,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort((a, b) => {
      switch (sort) {
        case "price":
          return a.pricePaise - b.pricePaise || a.slug.localeCompare(b.slug);
        case "name":
          return a.name.localeCompare(b.name);
        case "new":
          return (
            b.introduced.localeCompare(a.introduced) ||
            a.slug.localeCompare(b.slug)
          );
        default:
          return 0;
      }
    });
  const pages = Math.max(1, Math.ceil(rows.length / 3)),
    page = Math.min(
      pages,
      Math.max(1, Math.floor(Number(params.get("page"))) || 1),
    );
  return (
    <>
      <div className="filters">
        <Input
          id="catalogue-search"
          label="Search products"
          type="search"
          value={q}
          onChange={(e) => update("q", e.target.value)}
        />
        {!category && (
          <Select
            id="category"
            label="Collection"
            value={group}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All collections</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </Select>
        )}
        <Select
          id="stock"
          label="Availability"
          value={stock}
          onChange={(e) => update("stock", e.target.value)}
        >
          <option value="">Any availability</option>
          <option value="available">In stock</option>
          <option value="out">Sold out</option>
        </Select>
        <Select
          id="sort"
          label="Sort by"
          value={sort}
          onChange={(e) => update("sort", e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price">Price · low to high</option>
          <option value="name">Name</option>
          <option value="new">Newest</option>
        </Select>
      </div>
      <div className="actions">
        <p role="status">
          {rows.length} {rows.length === 1 ? "product" : "products"} · Page{" "}
          {page} of {pages}
        </p>
        <Button
          variant="quiet"
          onClick={() => router.replace(path, { scroll: false })}
        >
          Reset filters
        </Button>
      </div>
      {rows.length ? (
        <div className="product-grid">
          {rows.slice((page - 1) * 3, page * 3).map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      ) : (
        <p>
          No products match these filters. Clear your search to browse this
          collection.
        </p>
      )}
      <div className="actions">
        <Button
          variant="secondary"
          disabled={page <= 1}
          onClick={() => update("page", String(page - 1))}
        >
          Previous page
        </Button>
        <Button
          variant="secondary"
          disabled={page >= pages}
          onClick={() => update("page", String(page + 1))}
        >
          Next page
        </Button>
      </div>
      <nav aria-label="Product lookup alternatives">
        <Link href="/privacy-lab/microphone">Voice search preview</Link>
        <Link href="/privacy-lab/camera">Product scan preview</Link>
      </nav>
    </>
  );
}
