"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  products,
  filterAndSortProducts,
  type Product,
  type SortOption,
} from "@/data/products";
import { useSearchParams } from 'next/navigation';

interface ProductCatalogProps {
  onTryOn: (product: Product) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price Low → High" },
  { value: "price-desc", label: "Price High → Low" },
  { value: "name-asc", label: "Name A-Z" },
  { value: "name-desc", label: "Name Z-A" },
];

export default function ProductCatalog({ onTryOn }: ProductCatalogProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const searchParams = useSearchParams();

  const displayed = useMemo(
    () => filterAndSortProducts(products, query, sort, searchParams.get("kiosk")?.toLowerCase() || ""),
    [query, sort]
  );

  return (
    <div className="animate-fade-in mx-auto w-full max-w-7xl px-6 py-10">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Product Catalog
        </h2>
        <p className="mt-3 text-lg text-neutral-500">
          Browse and try on our latest collection
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            placeholder="Search by name or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white py-3.5 pl-12 pr-4 text-base outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-base outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {displayed.length === 0 ? (
        <p className="mt-16 text-center text-lg text-neutral-500">
          No products match your search.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayed.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-md"
            >
              <div className="relative aspect-square bg-neutral-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover p-6"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-medium uppercase tracking-wide text-neutral-400">
                  {product.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
                <p className="mt-2 text-xl font-medium">
                  ${product.price.toFixed(2)}
                </p>
                <button
                  type="button"
                  onClick={() => onTryOn(product)}
                  className="mt-4 min-h-[48px] rounded-xl bg-neutral-900 px-4 py-3 text-base font-medium text-white transition hover:bg-neutral-800 active:scale-[0.98]"
                >
                  Try On
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
