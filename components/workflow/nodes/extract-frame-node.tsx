"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";

import { HANDLE_IDS, useConnectedTargetHandles } from "@/features/workflow/handles";
import { NodeShell } from "@/components/workflow/nodes/node-shell";
import type { ExtractFrameWorkflowNode } from "@/features/workflow/types";

function ExtractFrameNodeComponent({
  id,
  data,
  selected,
}: NodeProps<ExtractFrameWorkflowNode>) {
  const connectedTargetHandles = useConnectedTargetHandles(id);
  const isTimestampConnected = connectedTargetHandles.has(
    HANDLE_IDS.TIMESTAMP_INPUT,
  );

  return (
    <>
      <NodeShell
        title={data.title}
        subtitle={data.subtitle}
        status={data.status}
        selected={selected}
      >
        {connectedTargetHandles.has(HANDLE_IDS.VIDEO_URL_INPUT) ? (
          <p className="text-[10px] text-amber-300">Connected from upstream</p>
        ) : null}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">Video URL Input</label>
          <input
            value={data.videoUrl ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { videoUrl: event.target.value })
            }
            disabled={connectedTargetHandles.has(HANDLE_IDS.VIDEO_URL_INPUT)}
            placeholder="https://..."
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-300">Timestamp</label>
            {isTimestampConnected ? (
              <span className="text-[10px] text-amber-300">Connected from upstream</span>
            ) : null}
          </div>
          <input
            value={data.timestamp}
            onChange={(event) =>
              data.onDataChange?.(id, { timestamp: event.target.value })
            }
            disabled={isTimestampConnected}
            placeholder='0 or "50%"'
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-neutral-300">Extracted Frame URL</p>
          <div className="min-h-14 rounded-md border border-dashed border-neutral-700 bg-neutral-950/70 px-2.5 py-2 text-xs text-neutral-400">
            {data.outputImageUrl?.trim()
              ? data.outputImageUrl
              : "Frame output URL will appear here in a later phase."}
          </div>
        </div>
      </NodeShell>

      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.VIDEO_URL_INPUT}
        style={{ top: 88 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.TIMESTAMP_INPUT}
        style={{ top: 132 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="source"
        position={Position.Right}
        id={HANDLE_IDS.IMAGE_OUTPUT}
        style={{ top: 132 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
    </>
  );
}

export const ExtractFrameNode = memo(ExtractFrameNodeComponent);
ExtractFrameNode.displayName = "ExtractFrameNode";
