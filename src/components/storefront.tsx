"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { products, type Product } from "@/data/products";
import { useCart } from "@/context/cart-context";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="mt-1 text-[13px] tracking-tight text-[#1d4f8d]" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}<span className="text-[#aab1ba]">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <article className="min-w-0">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative mx-auto h-30 w-full overflow-hidden">
          <Image src={product.image} alt={product.title} fill sizes="180px" className="object-contain" />
        </div>
        <h3 className="mt-2 text-[14px] font-bold leading-tight">{product.title}</h3>
      </Link>
      <p className="mt-1 text-[13px] font-bold">${product.price}</p>
      {<Stars rating={product.rating} />}
      <button
        onClick={() => addItem(product)}
        className="mt-2 rounded-md bg-[#1d4f8d] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#163e70]"
      >
        Add to Cart
      </button>
    </article>
  );
}

export function Storefront() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // const category = searchParams.get("category") ?? "All";
  const rawCategory = searchParams.get("category");
  const selectedCategories = rawCategory ? rawCategory.split(",") : [ ];
  const maxPrice = Number(searchParams.get("price") ?? 1000);
  const query = (searchParams.get("q") ?? "").toLowerCase();

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const priceMatch = product.price <= maxPrice;
        const queryMatch = !query || product.title.toLowerCase().includes(query);
        return categoryMatch && priceMatch && queryMatch;
      }),
    [selectedCategories, maxPrice, query],
  );

  const toggleCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if(category === "All") {
      params.delete("category");
    } else{
      const next = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];

    if (next.length === 0) params.delete("category");
    else params.set("category", next.join(","));
    }

    router.replace(`/?${params.toString()}`);
  };

  const updateFilter = (key: "category" | "price" | "sort", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "All" || (key === "sort" && value === "name")) params.delete(key);
    else params.set(key, value);
    router.push(`/?${params.toString()}`);
  };

  return (
    <main className="mx-auto flex min-h-162.5 max-w-200 flex-col gap-6 px-5 pb-16 pt-5 md:flex-row md:gap-8">
      <aside className="h-fit w-full shrink-0 rounded-lg bg-[#1d4f8d] p-4 text-white md:w-42.5">
        <h2 className="text-[19px] font-bold">Filters</h2>
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-semibold">Category</legend>
          {["All", "Electronics", "Clothing", "Home"].map((item) => (
            <label key={item} className="mb-2 flex cursor-pointer items-center gap-2 text-xs">
              {/* multiple categories can be selected, so we need to use checkboxes instead of radio buttons */}
              <input
                type="checkbox"
                name="category"
                value={item}
                checked={item === "All" ? selectedCategories.length === 0 : selectedCategories.includes(item)}
                onChange={() => toggleCategory(item)}
                className="accent-white"
              />
              {item}
            </label>
          ))}
        </fieldset>
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-semibold">Price</legend>
          <input
            type="range"
            min="0"
            max="1000"
            value={maxPrice}
            onChange={(event) => updateFilter("price", event.target.value)}
            className="w-full accent-white"
          />
          <div className="mt-1 flex justify-between text-[11px]"><span>0</span><span>{maxPrice}</span></div>
        </fieldset>
      </aside>

      <section className="min-w-0 flex-1">
        <h1 className="mb-5 text-[23px] font-bold text-[#10284e]">Product Listing</h1>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-16 rounded-lg border border-slate-200 py-12 text-center text-slate-500">No products found. 
          <button onClick={() => router.push("/")} className="mt-3 rounded-md bg-[#1d4f8d] px-4 py-1.5 text-xs font-bold text-white">
            Reset Filters
          </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </main>
  );
}

