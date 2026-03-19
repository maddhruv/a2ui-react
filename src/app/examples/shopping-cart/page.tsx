"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function ShoppingCartExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/shopping-cart"
        title="Shopping Cart"
        description="A shopping cart with items, quantities, and totals. Demonstrates data model binding for computed values like subtotal and tax, plus action events for removing items and checkout."
      />
    </div>
  );
}
