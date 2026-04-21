"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";

import { HANDLE_IDS, useConnectedTargetHandles } from "@/features/workflow/handles";
import { LLM_MODEL_OPTIONS } from "@/features/workflow/constants";
import type { LlmWorkflowNode } from "@/features/workflow/types";
import { NodeShell } from "@/components/workflow/nodes/node-shell";

function LlmNodeComponent({ id, data, selected }: NodeProps<LlmWorkflowNode>) {
  const connectedTargetHandles = useConnectedTargetHandles(id);
  const isSystemPromptConnected = connectedTargetHandles.has(
    HANDLE_IDS.SYSTEM_PROMPT_INPUT,
  );
  const isUserMessageConnected = connectedTargetHandles.has(
    HANDLE_IDS.USER_MESSAGE_INPUT,
  );
  const isImagesConnected = connectedTargetHandles.has(HANDLE_IDS.IMAGES_INPUT);

  return (
    <>
      <NodeShell
        title={data.title}
        subtitle={data.subtitle}
        status={data.status}
        selected={selected}
      >
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">Model</label>
          <select
            value={data.model}
            onChange={(event) => data.onDataChange?.(id, { model: event.target.value })}
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all focus:border-neutral-600"
          >
            {LLM_MODEL_OPTIONS.map((modelOption) => (
              <option key={modelOption} value={modelOption}>
                {modelOption}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-300">System Prompt</label>
            {isSystemPromptConnected ? (
              <span className="text-[10px] text-amber-300">Connected from upstream</span>
            ) : null}
          </div>
          <textarea
            value={data.systemPrompt ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { systemPrompt: event.target.value })
            }
            disabled={isSystemPromptConnected}
            placeholder="Optional system prompt"
            className="min-h-16 w-full resize-none rounded-md border border-neutral-700 bg-neutral-950 px-2.5 py-2 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-300">User Message</label>
            {isUserMessageConnected ? (
              <span className="text-[10px] text-amber-300">Connected from upstream</span>
            ) : null}
          </div>
          <textarea
            value={data.userMessage}
            onChange={(event) =>
              data.onDataChange?.(id, { userMessage: event.target.value })
            }
            disabled={isUserMessageConnected}
            placeholder="Required user message"
            className="min-h-16 w-full resize-none rounded-md border border-neutral-700 bg-neutral-950 px-2.5 py-2 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-300">Images Input</label>
            {isImagesConnected ? (
              <span className="text-[10px] text-amber-300">Connected from upstream</span>
            ) : null}
          </div>
          <input
            value={data.imagesInput ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { imagesInput: event.target.value })
            }
            disabled={isImagesConnected}
            placeholder="Manual image URLs (comma-separated)"
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-neutral-300">Inline Output</p>
          <div className="min-h-18 rounded-md border border-neutral-700 bg-neutral-950 px-2.5 py-2 text-xs leading-relaxed text-neutral-300">
            {data.output?.trim()
              ? data.output
              : "LLM output will appear here after execution in later phases."}
          </div>
        </div>
      </NodeShell>

      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.SYSTEM_PROMPT_INPUT}
        style={{ top: 88 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.USER_MESSAGE_INPUT}
        style={{ top: 132 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.IMAGES_INPUT}
        style={{ top: 176 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="source"
        position={Position.Right}
        id={HANDLE_IDS.OUTPUT}
        style={{ top: 200 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
    </>
  );
}

export const LlmNode = memo(LlmNodeComponent);
LlmNode.displayName = "LlmNode";
