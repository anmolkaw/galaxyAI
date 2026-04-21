"use client";

import {
  CropIcon,
  FrameIcon,
  ImageIcon,
  MessageSquareTextIcon,
  TypeIcon,
  VideoIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { useCallback } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QUICK_ACCESS_NODE_TYPES } from "@/features/workflow/constants";
import {
  createWorkflowNode,
  getNextNodePosition,
} from "@/features/workflow/node-factory";
import { useWorkflowStore } from "@/features/workflow/store/workflow-store";
import type { WorkflowNodeType } from "@/features/workflow/types";

const nodeTypeIcons: Record<WorkflowNodeType, ComponentType<{ className?: string }>> = {
  text: TypeIcon,
  "upload-image": ImageIcon,
  "upload-video": VideoIcon,
  "run-llm": MessageSquareTextIcon,
  "crop-image": CropIcon,
  "extract-frame": FrameIcon,
};

export function LeftSidebar() {
  const leftSidebarSearch = useWorkflowStore((state) => state.leftSidebarSearch);
  const setLeftSidebarSearch = useWorkflowStore(
    (state) => state.setLeftSidebarSearch,
  );
  const nodes = useWorkflowStore((state) => state.nodes);
  const setNodes = useWorkflowStore((state) => state.setNodes);

  const filteredButtons = QUICK_ACCESS_NODE_TYPES.filter((item) =>
    item.label.toLowerCase().includes(leftSidebarSearch.toLowerCase()),
  );

  const handleAddNode = useCallback(
    (nodeType: WorkflowNodeType) => {
      const nextNode = createWorkflowNode(
        nodeType,
        getNextNodePosition(nodes),
        nodes,
      );
      setNodes([...nodes, nextNode]);
    },
    [nodes, setNodes],
  );

  return (
    <aside className="w-[260px] shrink-0 overflow-y-auto border-r border-neutral-800 bg-neutral-900 p-4 shadow-lg shadow-black/20 max-md:hidden">
      <div className="flex h-full flex-col gap-4 overflow-hidden">
        <Input
          value={leftSidebarSearch}
          onChange={(event) => setLeftSidebarSearch(event.target.value)}
          placeholder="Search nodes"
          aria-label="Search nodes"
          className="bg-neutral-950"
        />

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
          <h2 className="text-xs font-medium tracking-wider text-neutral-400 uppercase">
            Nodes
          </h2>

          {filteredButtons.map(({ label, type }) => {
            const Icon = nodeTypeIcons[type];

            return (
              <Button
                key={type}
                type="button"
                variant="outline"
                onClick={() => handleAddNode(type)}
                className="h-10 justify-start border-neutral-700 bg-neutral-900 text-neutral-200 transition-all hover:bg-neutral-800 hover:text-white"
              >
                <Icon className="size-4 text-neutral-400" />
                {label}
              </Button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
