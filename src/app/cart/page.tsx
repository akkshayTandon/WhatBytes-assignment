"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/cart-context";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="mx-auto min-h-[650px] max-w-[800px] px-5 py-10">
      <h1 className="mb-6 text-2xl font-bold">Your Cart</h1>
      {items.length === 0 ? (
        <div className="rounded-lg border border-slate-200 py-16 text-center">
          <p className="text-slate-500">Your cart is empty.</p>
          <Link href="/" className="mt-4 inline-block rounded-md bg-[#1d4f8d] px-5 py-2 text-sm font-bold text-white">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-[1fr_220px]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-[80px_1fr_auto] items-center gap-4 rounded-lg border border-slate-200 p-3">
                <div className="relative h-20 w-20"><Image src={item.image} alt={item.title} fill sizes="80px" className="object-contain" /></div>
                <div><h2 className="font-bold">{item.title}</h2><p className="mt-1 text-sm text-slate-500">${item.price}</p></div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-8 w-8 rounded border">-</button>
                  <span className="w-6 text-center text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-8 w-8 rounded border">+</button>
                  <button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.title}`} className="ml-2 text-red-600"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-lg bg-slate-50 p-5">
            <h2 className="font-bold">Price Summary</h2>
            <div className="mt-4 flex justify-between text-sm"><span>Subtotal</span><strong>${subtotal}</strong></div>
          </aside>
        </div>
      )}
    </main>
  );
}
