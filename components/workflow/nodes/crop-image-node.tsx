"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";

import { HANDLE_IDS, useConnectedTargetHandles } from "@/features/workflow/handles";
import type { CropImageWorkflowNode } from "@/features/workflow/types";
import { NodeShell } from "@/components/workflow/nodes/node-shell";

function CropImageNodeComponent({
  id,
  data,
  selected,
}: NodeProps<CropImageWorkflowNode>) {
  const connectedTargetHandles = useConnectedTargetHandles(id);

  const isXConnected = connectedTargetHandles.has(HANDLE_IDS.X_PERCENT_INPUT);
  const isYConnected = connectedTargetHandles.has(HANDLE_IDS.Y_PERCENT_INPUT);
  const isWidthConnected = connectedTargetHandles.has(
    HANDLE_IDS.WIDTH_PERCENT_INPUT,
  );
  const isHeightConnected = connectedTargetHandles.has(
    HANDLE_IDS.HEIGHT_PERCENT_INPUT,
  );

  return (
    <>
      <NodeShell
        title={data.title}
        subtitle={data.subtitle}
        status={data.status}
        selected={selected}
      >
        {connectedTargetHandles.has(HANDLE_IDS.IMAGE_URL_INPUT) ? (
          <p className="text-[10px] text-amber-300">Connected from upstream</p>
        ) : null}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">Image URL Input</label>
          <input
            value={data.imageUrl ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { imageUrl: event.target.value })
            }
            disabled={connectedTargetHandles.has(HANDLE_IDS.IMAGE_URL_INPUT)}
            placeholder="https://..."
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-300">X %</label>
              {isXConnected ? (
                <span className="text-[10px] text-amber-300">Connected</span>
              ) : null}
            </div>
            <input
              type="number"
              value={data.xPercent}
              disabled={isXConnected}
              onChange={(event) =>
                data.onDataChange?.(id, { xPercent: Number(event.target.value) })
              }
              className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-300">Y %</label>
              {isYConnected ? (
                <span className="text-[10px] text-amber-300">Connected</span>
              ) : null}
            </div>
            <input
              type="number"
              value={data.yPercent}
              disabled={isYConnected}
              onChange={(event) =>
                data.onDataChange?.(id, { yPercent: Number(event.target.value) })
              }
              className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-300">Width %</label>
              {isWidthConnected ? (
                <span className="text-[10px] text-amber-300">Connected</span>
              ) : null}
            </div>
            <input
              type="number"
              value={data.widthPercent}
              disabled={isWidthConnected}
              onChange={(event) =>
                data.onDataChange?.(id, { widthPercent: Number(event.target.value) })
              }
              className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-neutral-300">Height %</label>
              {isHeightConnected ? (
                <span className="text-[10px] text-amber-300">Connected</span>
              ) : null}
            </div>
            <input
              type="number"
              value={data.heightPercent}
              disabled={isHeightConnected}
              onChange={(event) =>
                data.onDataChange?.(id, { heightPercent: Number(event.target.value) })
              }
              className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all focus:border-neutral-600 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <div className="rounded-md border border-dashed border-neutral-700 bg-neutral-950/70 px-2.5 py-2 text-xs text-neutral-400">
          Output emits cropped image URL
        </div>
      </NodeShell>

      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.IMAGE_URL_INPUT}
        style={{ top: 88 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.X_PERCENT_INPUT}
        style={{ top: 122 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.Y_PERCENT_INPUT}
        style={{ top: 152 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.WIDTH_PERCENT_INPUT}
        style={{ top: 182 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="target"
        position={Position.Left}
        id={HANDLE_IDS.HEIGHT_PERCENT_INPUT}
        style={{ top: 212 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
      <Handle
        type="source"
        position={Position.Right}
        id={HANDLE_IDS.IMAGE_OUTPUT}
        style={{ top: 182 }}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
    </>
  );
}

export const CropImageNode = memo(CropImageNodeComponent);
CropImageNode.displayName = "CropImageNode";
