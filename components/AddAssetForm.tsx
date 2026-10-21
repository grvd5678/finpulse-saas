'use client';

import { addAsset } from "@/lib/actions";
import { useRef, useState, useTransition } from "react";
import { Plus, Loader2 } from "lucide-react";

export default function AddAssetForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      await addAsset(formData);
      formRef.current?.reset();
    });
  };

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="mt-4 p-3.5 border border-slate-800 rounded-xl bg-slate-950/60 flex flex-wrap gap-2.5 items-center text-xs"
    >
      <input
        name="ticker"
        placeholder="Ticker (e.g. TSLA)"
        required
        className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-slate-100 placeholder:text-slate-500 w-28 focus:outline-none focus:border-indigo-500"
      />
      <input
        name="name"
        placeholder="Asset / Company Name"
        required
        className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-slate-100 placeholder:text-slate-500 flex-1 min-w-[130px] focus:outline-none focus:border-indigo-500"
      />
      <input
        name="price"
        placeholder="Price ($)"
        required
        type="number"
        step="0.01"
        className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-slate-100 placeholder:text-slate-500 w-24 focus:outline-none focus:border-indigo-500"
      />
      <input
        name="changePct"
        placeholder="Change %"
        required
        type="number"
        step="0.01"
        className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-slate-100 placeholder:text-slate-500 w-24 focus:outline-none focus:border-indigo-500"
      />
      
      <button
        type="submit"
        disabled={isPending}
        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
      >
        {isPending ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Adding...
          </>
        ) : (
          <>
            <Plus className="w-3.5 h-3.5" /> Add Holding
          </>
        )}
      </button>
    </form>
  );
}
