"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { UploadIcon, VideoIcon } from "lucide-react";
import { memo } from "react";

import { NodeShell } from "@/components/workflow/nodes/node-shell";
import { Button } from "@/components/ui/button";
import { HANDLE_IDS } from "@/features/workflow/handles";
import type { UploadVideoWorkflowNode } from "@/features/workflow/types";

function UploadVideoNodeComponent({
  id,
  data,
  selected,
}: NodeProps<UploadVideoWorkflowNode>) {
  return (
    <>
      <NodeShell
        title={data.title}
        subtitle={data.subtitle}
        status={data.status}
        selected={selected}
      >
        <Button
          type="button"
          variant="outline"
          className="h-8 w-full justify-start border-neutral-700 bg-neutral-950 text-xs text-neutral-200 transition-all hover:bg-neutral-800"
        >
          <UploadIcon className="size-3.5" />
          Select Video (Phase 6)
        </Button>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">File Name</label>
          <input
            value={data.fileName ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { fileName: event.target.value })
            }
            placeholder="promo-video.mp4"
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-300">Video URL</label>
          <input
            value={data.videoUrl ?? ""}
            onChange={(event) =>
              data.onDataChange?.(id, { videoUrl: event.target.value })
            }
            placeholder="https://..."
            className="h-8 w-full rounded-md border border-neutral-700 bg-neutral-950 px-2.5 text-xs text-neutral-100 outline-none transition-all placeholder:text-neutral-500 focus:border-neutral-600"
          />
        </div>

        <div className="flex items-center gap-2 rounded-md border border-dashed border-neutral-700 bg-neutral-950/70 px-2.5 py-2 text-xs text-neutral-400">
          <VideoIcon className="size-3.5" />
          Output emits video URL
        </div>
      </NodeShell>

      <Handle
        type="source"
        position={Position.Right}
        id={HANDLE_IDS.VIDEO_OUTPUT}
        className="h-3 w-3 border border-neutral-700 bg-neutral-300"
      />
    </>
  );
}

export const UploadVideoNode = memo(UploadVideoNodeComponent);
UploadVideoNode.displayName = "UploadVideoNode";
