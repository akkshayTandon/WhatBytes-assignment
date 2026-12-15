import { Suspense } from "react";
import { Storefront } from "@/components/storefront";

export default function Home() {
  return (
    <Suspense fallback={<main className="min-h-162.5" />}>
      <Storefront />
    </Suspense>
  );
}

