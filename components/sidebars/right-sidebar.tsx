"use client";

import { RefreshCwIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useWorkflowStore } from "@/features/workflow/store/workflow-store";
import type { WorkflowSummary } from "@/features/workflow/types";

type WorkflowsListResponse = {
  workflows: WorkflowSummary[];
};

export function RightSidebar() {
  const pathname = usePathname();
  const isRightSidebarOpen = useWorkflowStore(
    (state) => state.isRightSidebarOpen,
  );
  const currentWorkflowId = useWorkflowStore((state) => state.currentWorkflowId);

  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWorkflows = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/workflows", {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to load workflows");
      }

      const data = (await response.json()) as WorkflowsListResponse;
      setWorkflows(data.workflows);
    } catch (fetchError) {
      const message =
        fetchError instanceof Error
          ? fetchError.message
          : "Failed to load workflows";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchWorkflows();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [fetchWorkflows, pathname, currentWorkflowId]);

  if (!isRightSidebarOpen) {
    return null;
  }

  return (
    <aside className="w-[320px] shrink-0 overflow-y-auto border-l border-neutral-800 bg-neutral-900 p-4 shadow-lg shadow-black/20 max-lg:hidden">
      <div className="flex h-full flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900/80 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wide text-neutral-200">
            Workflows
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => void fetchWorkflows()}
            className="text-neutral-300 hover:bg-neutral-800"
            aria-label="Refresh workflows"
          >
            <RefreshCwIcon className="size-4" />
          </Button>
        </div>

        {isLoading ? (
          <div className="rounded-md border border-dashed border-neutral-800 bg-neutral-950/60 p-3 text-xs text-neutral-400">
            Loading workflows...
          </div>
        ) : null}

        {error ? (
          <div className="rounded-md border border-red-900/40 bg-red-950/20 p-3 text-xs text-red-300">
            {error}
          </div>
        ) : null}

        {!isLoading && !error && workflows.length === 0 ? (
          <div className="rounded-md border border-dashed border-neutral-800 bg-neutral-950/60 p-3 text-xs text-neutral-400">
            No workflows yet
          </div>
        ) : null}

        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
          {workflows.map((workflow) => {
            const isActive =
              pathname === `/workflow/${workflow.id}` ||
              currentWorkflowId === workflow.id;

            return (
              <Link
                key={workflow.id}
                href={`/workflow/${workflow.id}`}
                className={`rounded-md border px-3 py-2 text-xs transition-all ${
                  isActive
                    ? "border-neutral-500 bg-neutral-800 text-neutral-100"
                    : "border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900"
                }`}
              >
                <p className="truncate font-medium">{workflow.name}</p>
                <p className="mt-1 text-[10px] text-neutral-500">
                  Updated {new Date(workflow.updatedAt).toLocaleString()}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
