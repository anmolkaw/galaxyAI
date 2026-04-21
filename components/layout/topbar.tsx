"use client";

import { UserButton } from "@clerk/nextjs";
import {
  FileJsonIcon,
  FolderUpIcon,
  PanelRightIcon,
  PlayIcon,
  PlusIcon,
  SaveIcon,
  UploadIcon,
} from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useRef, useState, type ChangeEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createBlankWorkflowGraph } from "@/features/workflow/node-factory";
import {
  serializeWorkflowGraph,
  validateImportedWorkflowJson,
} from "@/features/workflow/serialization";
import { useWorkflowStore } from "@/features/workflow/store/workflow-store";
import type { WorkflowEditorState, WorkflowExportData } from "@/features/workflow/types";

type ApiWorkflowResponse = {
  workflow: WorkflowEditorState;
};

function downloadJsonFile(fileName: string, data: WorkflowExportData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function getExportFileName(workflowName: string) {
  const safeName = workflowName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${safeName || "workflow"}.json`;
}

export function Topbar() {
  const router = useRouter();
  const pathname = usePathname();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleRightSidebar = useWorkflowStore((state) => state.toggleRightSidebar);
  const currentWorkflowId = useWorkflowStore((state) => state.currentWorkflowId);
  const currentWorkflowName = useWorkflowStore((state) => state.currentWorkflowName);
  const setCurrentWorkflowName = useWorkflowStore(
    (state) => state.setCurrentWorkflowName,
  );
  const setCurrentWorkflowMeta = useWorkflowStore(
    (state) => state.setCurrentWorkflowMeta,
  );
  const hydrateWorkflowGraph = useWorkflowStore(
    (state) => state.hydrateWorkflowGraph,
  );
  const hydrateWorkflowEditorState = useWorkflowStore(
    (state) => state.hydrateWorkflowEditorState,
  );
  const nodes = useWorkflowStore((state) => state.nodes);
  const edges = useWorkflowStore((state) => state.edges);

  const [isSaving, setIsSaving] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const setSuccessFeedback = useCallback((message: string) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback(null);
    }, 2400);
  }, []);

  const setErrorFeedback = useCallback((message: string) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback(null);
    }, 3200);
  }, []);

  const handleNewWorkflow = useCallback(() => {
    setCurrentWorkflowMeta({
      id: null,
      name: "Untitled Workflow",
    });
    hydrateWorkflowGraph(createBlankWorkflowGraph());
    router.push("/workflow" as Route);
    setSuccessFeedback("Started a new workflow");
  }, [hydrateWorkflowGraph, router, setCurrentWorkflowMeta, setSuccessFeedback]);

  const handleSaveWorkflow = useCallback(async () => {
    setIsSaving(true);

    try {
      const graph = serializeWorkflowGraph(nodes, edges);
      const payload = {
        name: currentWorkflowName.trim() || "Untitled Workflow",
        nodes: graph.nodes,
        edges: graph.edges,
      };

      const endpoint = currentWorkflowId
        ? `/api/workflows/${currentWorkflowId}`
        : "/api/workflows";
      const method = currentWorkflowId ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(error?.error ?? "Failed to save workflow");
      }

      const data = (await response.json()) as ApiWorkflowResponse;
      hydrateWorkflowEditorState(data.workflow);

      const targetPath = `/workflow/${data.workflow.workflowId}` as Route;
      if (pathname !== targetPath) {
        router.replace(targetPath);
      }

      setSuccessFeedback("Workflow saved");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to save workflow";
      setErrorFeedback(message);
    } finally {
      setIsSaving(false);
    }
  }, [
    currentWorkflowId,
    currentWorkflowName,
    edges,
    hydrateWorkflowEditorState,
    nodes,
    pathname,
    router,
    setErrorFeedback,
    setSuccessFeedback,
  ]);

  const handleExportWorkflow = useCallback(() => {
    try {
      const graph = serializeWorkflowGraph(nodes, edges);
      const exportData: WorkflowExportData = {
        name: currentWorkflowName.trim() || "Untitled Workflow",
        nodes: graph.nodes,
        edges: graph.edges,
      };

      downloadJsonFile(getExportFileName(exportData.name), exportData);
      setSuccessFeedback("Workflow exported");
    } catch {
      setErrorFeedback("Failed to export workflow");
    }
  }, [currentWorkflowName, edges, nodes, setErrorFeedback, setSuccessFeedback]);

  const importWorkflowPayload = useCallback(
    async (payload: unknown) => {
      const imported = validateImportedWorkflowJson(payload);

      const response = await fetch("/api/workflows/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(imported),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(error?.error ?? "Failed to import workflow");
      }

      const data = (await response.json()) as ApiWorkflowResponse;
      hydrateWorkflowEditorState(data.workflow);
      router.push(`/workflow/${data.workflow.workflowId}` as Route);
      setSuccessFeedback("Workflow imported");
    },
    [hydrateWorkflowEditorState, router, setSuccessFeedback],
  );

  const handleImportFromPaste = useCallback(async () => {
    const pasted = window.prompt("Paste workflow JSON");

    if (!pasted) {
      return;
    }

    setIsImporting(true);

    try {
      const payload = JSON.parse(pasted) as unknown;
      await importWorkflowPayload(payload);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to import JSON";
      setErrorFeedback(message);
    } finally {
      setIsImporting(false);
    }
  }, [importWorkflowPayload, setErrorFeedback]);

  const handleImportFileClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleImportFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if (!file) {
        return;
      }

      setIsImporting(true);

      try {
        const fileText = await file.text();
        const payload = JSON.parse(fileText) as unknown;
        await importWorkflowPayload(payload);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to import file";
        setErrorFeedback(message);
      } finally {
        event.target.value = "";
        setIsImporting(false);
      }
    },
    [importWorkflowPayload, setErrorFeedback],
  );

  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-neutral-800 bg-neutral-950 px-4 shadow-sm shadow-black/30">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Link
          href="/workflow"
          className="shrink-0 text-base font-semibold tracking-wide text-neutral-200 transition-all hover:text-white"
        >
          NextFlow
        </Link>

        <Input
          value={currentWorkflowName}
          onChange={(event) => setCurrentWorkflowName(event.target.value)}
          className="h-8 w-64 bg-neutral-900 text-xs"
          aria-label="Workflow name"
        />

        {feedback ? (
          <span className="truncate text-xs text-neutral-300">{feedback}</span>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={handleNewWorkflow}
          className="border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <PlusIcon className="size-4" />
          New
        </Button>

        <Button
          variant="outline"
          size="sm"
          type="button"
          disabled
          className="border-neutral-700 bg-neutral-900 text-neutral-500"
        >
          <PlayIcon className="size-4" />
          Run Workflow
        </Button>

        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={handleSaveWorkflow}
          disabled={isSaving}
          className="border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <SaveIcon className="size-4" />
          {isSaving ? "Saving..." : "Save"}
        </Button>

        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={handleExportWorkflow}
          className="border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <UploadIcon className="size-4" />
          Export
        </Button>

        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={handleImportFromPaste}
          disabled={isImporting}
          className="border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <FileJsonIcon className="size-4" />
          Import
        </Button>

        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={handleImportFileClick}
          disabled={isImporting}
          className="border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <FolderUpIcon className="size-4" />
          Import File
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleImportFileChange}
          className="hidden"
        />

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleRightSidebar}
          aria-label="Toggle history sidebar"
          className="text-neutral-300 transition-all hover:bg-neutral-800 hover:text-white"
        >
          <PanelRightIcon className="size-4" />
        </Button>
        <UserButton />
      </div>
    </header>
  );
}
