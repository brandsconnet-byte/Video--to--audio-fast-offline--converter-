"use client";

import React, { useEffect, useState } from "react";
import { Coffee, Heart, X } from "lucide-react";

const DISMISS_KEY = "audiosync-support-dismissed";
const DISMISS_EVENT = "audiosync-support-dismiss";

export function SupportCard() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(localStorage.getItem(DISMISS_KEY) === "1");

    const onDismiss = () => setHidden(true);
    window.addEventListener(DISMISS_EVENT, onDismiss);
    return () => window.removeEventListener(DISMISS_EVENT, onDismiss);
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setHidden(true);
  }

  if (hidden) return null;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-white via-indigo-50/60 to-cyan-50/70 p-4 sm:p-5 shadow-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-amber-300/30 to-fuchsia-300/20 blur-2xl"
      />

      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss support card"
        className="absolute right-2.5 top-2.5 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/70 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm">
          <Coffee className="h-4 w-4 text-white" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="space-y-1">
            <h2 className="font-display text-sm font-bold tracking-tight text-slate-900">
              Buy me a coffee
            </h2>
            <p className="text-xs leading-relaxed text-slate-600">
              AudioSync is free, runs entirely on your device, and never
              uploads your files. A one-time $5 tip keeps it that way.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/api/checkout"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:from-amber-400 hover:to-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
              Support for $5
            </a>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
              <Heart className="h-3 w-3 text-rose-400" aria-hidden="true" />
              One-time · No subscription
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
