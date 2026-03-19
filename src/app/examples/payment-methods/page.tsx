"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function PaymentMethodsExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/payment-methods"
        title="Payment Methods"
        description="Saved payment methods with add and remove actions. Each payment card shows card type, last 4 digits, and expiry. Demonstrates interactive CRUD-like operations through A2UI action events."
      />
    </div>
  );
}
