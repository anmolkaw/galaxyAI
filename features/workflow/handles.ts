import { useStore } from "@xyflow/react";
import { useMemo } from "react";

import type { WorkflowEdge } from "@/features/workflow/types";

export const HANDLE_IDS = {
  TEXT_OUTPUT: "text_output",
  IMAGE_OUTPUT: "image_output",
  VIDEO_OUTPUT: "video_output",
  OUTPUT: "output",
  SYSTEM_PROMPT_INPUT: "system_prompt",
  USER_MESSAGE_INPUT: "user_message",
  IMAGES_INPUT: "images",
  IMAGE_URL_INPUT: "image_url",
  VIDEO_URL_INPUT: "video_url",
  TIMESTAMP_INPUT: "timestamp",
  X_PERCENT_INPUT: "x_percent",
  Y_PERCENT_INPUT: "y_percent",
  WIDTH_PERCENT_INPUT: "width_percent",
  HEIGHT_PERCENT_INPUT: "height_percent",
} as const;

export type WorkflowHandleId = (typeof HANDLE_IDS)[keyof typeof HANDLE_IDS];

export const WORKFLOW_HANDLE_ID_LIST = [
  HANDLE_IDS.TEXT_OUTPUT,
  HANDLE_IDS.IMAGE_OUTPUT,
  HANDLE_IDS.VIDEO_OUTPUT,
  HANDLE_IDS.OUTPUT,
  HANDLE_IDS.SYSTEM_PROMPT_INPUT,
  HANDLE_IDS.USER_MESSAGE_INPUT,
  HANDLE_IDS.IMAGES_INPUT,
  HANDLE_IDS.IMAGE_URL_INPUT,
  HANDLE_IDS.VIDEO_URL_INPUT,
  HANDLE_IDS.TIMESTAMP_INPUT,
  HANDLE_IDS.X_PERCENT_INPUT,
  HANDLE_IDS.Y_PERCENT_INPUT,
  HANDLE_IDS.WIDTH_PERCENT_INPUT,
  HANDLE_IDS.HEIGHT_PERCENT_INPUT,
] as const;

const workflowHandleIdSet = new Set<string>(WORKFLOW_HANDLE_ID_LIST);

export function isWorkflowHandleId(value: string): value is WorkflowHandleId {
  return workflowHandleIdSet.has(value);
}

export function getConnectedTargetHandles(
  nodeId: string,
  edges: WorkflowEdge[],
): Set<WorkflowHandleId> {
  const connectedHandles = new Set<WorkflowHandleId>();

  for (const edge of edges) {
    if (
      edge.target === nodeId &&
      typeof edge.targetHandle === "string" &&
      isWorkflowHandleId(edge.targetHandle)
    ) {
      connectedHandles.add(edge.targetHandle);
    }
  }

  return connectedHandles;
}

export function useConnectedTargetHandles(nodeId: string): Set<WorkflowHandleId> {
  const edges = useStore((state) => state.edges as WorkflowEdge[]);

  return useMemo(() => getConnectedTargetHandles(nodeId, edges), [edges, nodeId]);
}
