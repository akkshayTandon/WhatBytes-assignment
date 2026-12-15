"use client";

import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/cart-context";

export function Header() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { count } = useCart();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");

  useEffect(() => setSearch(searchParams.get("q") ?? ""), [searchParams]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (search.trim()) params.set("q", search.trim());
    else params.delete("q");
    router.push(`/?${params.toString()}`);
  };

  return (
    <header className="h-[78px] bg-[#1d4f8d] text-white">
      <div className="mx-auto flex h-full max-w-[800px] items-center justify-between px-5 max-md:gap-3">
        <Link href="/" className="text-[25px] font-bold">Logo</Link>
        <form onSubmit={submitSearch} className="relative ml-auto mr-6 max-md:mr-0">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search for products..."
            className="h-11 w-[260px] rounded-md border border-white/25 bg-transparent pl-10 pr-3 text-sm outline-none placeholder:text-white/70"
          />
        </form>
        <Link href="/cart" className="flex h-11 items-center gap-2 rounded-md border border-white/20 px-4 text-sm font-semibold">
          <ShoppingCart className="h-4 w-4" />
          Cart
          {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs text-[#1d4f8d]">{count}</span>}
        </Link>
      </div>
    </header>
  );
}

