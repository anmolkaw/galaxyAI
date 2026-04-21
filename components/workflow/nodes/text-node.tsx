"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";

import { NodeShell } from "@/components/workflow/nodes/node-shell";
import { HANDLE_IDS } from "@/features/workflow/handles";
import type { TextWorkflowNode } from "@/features/workflow/types";

function TextNodeComponent({ id, data, selected }: NodeProps<TextWorkflowNode>) {
  return (
    <>
      <NodeShell
        title={data.title}
        subtitle={data.subtitle}
        status={data.status}
        selected={selected}
      >
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">Text</label>
          <textarea
            value={data.text}
            onChange={(event) =>
              data.onDataChange?.(id, { text: event.target.value })
            }
            placeholder="Enter text input"
            className="min-h-20 w-full resize-none rounded-md border border-neutral-700 bg-neutral-950 px-2.5 py-2 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600"
          />
        </div>
      </NodeShell>

      <Handle
        type="source"
        position={Position.Right}
        id={HANDLE_IDS.TEXT_OUTPUT}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
    </>
  );
}

export const TextNode = memo(TextNodeComponent);
TextNode.displayName = "TextNode";
