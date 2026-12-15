"use client";

import Image from "next/image";
import { use, useState } from "react";
import { products } from "@/data/products";
import { useCart } from "@/context/cart-context";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find((item) => item.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  if (!product) {
    return <main className="mx-auto min-h-[650px] max-w-[800px] px-5 py-16 text-center">Product not found.</main>;
  }

  return (
    <main className="mx-auto grid min-h-[650px] max-w-[800px] gap-12 px-5 py-10 md:grid-cols-2">
      <div className="relative h-[420px] rounded-lg bg-slate-50">
        <Image src={product.image} alt={product.title} fill priority sizes="400px" className="object-contain p-8" />
      </div>
      <div>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="mt-3 text-2xl font-bold text-[#1d4f8d]">${product.price}</p>
        <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
        <p className="mt-5 text-sm"><span className="font-bold">Category:</span> {product.category}</p>
        <div className="mt-7 flex items-center gap-3">
          <span className="text-sm font-bold">Quantity</span>
          <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="h-9 w-9 rounded border border-slate-300">-</button>
          <span className="w-8 text-center">{quantity}</span>
          <button onClick={() => setQuantity((value) => value + 1)} className="h-9 w-9 rounded border border-slate-300">+</button>
        </div>
        <button onClick={() => addItem(product, quantity)} className="mt-6 rounded-md bg-[#1d4f8d] px-6 py-3 text-sm font-bold text-white">Add to Cart</button>
      </div>
    </main>
  );
}
