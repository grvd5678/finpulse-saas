'use client'

import { addAsset } from "@/lib/actions";
import { useRef } from "react";

export default function AddAssetForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await addAsset(formData); // Run the server action
        formRef.current?.reset(); // Clear the form after success
      }}
      className="mt-6 p-4 border border-border rounded-xl bg-background/50 flex flex-wrap gap-3 items-center"
    >
      <input name="ticker" placeholder="Ticker (TSLA)" required className="bg-background border border-border p-2 rounded text-sm w-28 text-foreground" />
      <input name="name" placeholder="Company Name" required className="bg-background border border-border p-2 rounded text-sm flex-1 min-w-30 text-foreground" />
      <input name="price" placeholder="Price" required type="number" step="0.01" className="bg-background border border-border p-2 rounded text-sm w-24 text-foreground" />
      <input name="changePct" placeholder="Change %" required type="number" step="0.01" className="bg-background border border-border p-2 rounded text-sm w-24 text-foreground" />
      
      <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded text-sm font-semibold hover:opacity-90 transition-opacity">
        + Add Asset
      </button>
    </form>
  );
}