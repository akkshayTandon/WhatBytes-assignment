import { Suspense } from "react";
import { Storefront } from "@/components/storefront";

export default function Home() {
  return (
    <Suspense fallback={<main className="min-h-[650px]" />}>
      <Storefront />
    </Suspense>
  );
}

