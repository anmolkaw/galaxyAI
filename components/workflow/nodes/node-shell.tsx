"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type NodeShellProps = {
  title: string;
  subtitle?: string | undefined;
  status?: string | undefined;
  selected?: boolean;
  children: ReactNode;
};

export function NodeShell({
  title,
  subtitle,
  status = "idle",
  selected,
  children,
}: NodeShellProps) {
  return (
    <article
      className={cn(
        "w-72 rounded-lg border border-neutral-800 bg-neutral-900 p-3 shadow-md transition-all",
        selected ? "ring-2 ring-neutral-600" : "",
      )}
    >
      <header className="mb-3 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-neutral-100">{title}</h3>
          {subtitle ? <p className="text-xs text-neutral-400">{subtitle}</p> : null}
        </div>
        <span className="rounded-full border border-neutral-700 bg-neutral-950 px-2 py-0.5 text-[10px] font-medium tracking-wide text-neutral-300 uppercase">
          {status}
        </span>
      </header>

      <div className="space-y-3">{children}</div>
    </article>
  );
}
