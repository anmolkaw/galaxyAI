import { parseWorkflowGraph } from "@/features/workflow/serialization";
import type {
  WorkflowEditorState,
  WorkflowSummary,
} from "@/features/workflow/types";

type WorkflowSummaryRecord = {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

type WorkflowEditorRecord = WorkflowSummaryRecord & {
  nodesJson: unknown;
  edgesJson: unknown;
};

export function toWorkflowSummary(record: WorkflowSummaryRecord): WorkflowSummary {
  return {
    id: record.id,
    name: record.name,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export function toWorkflowEditorState(
  record: WorkflowEditorRecord,
): WorkflowEditorState {
  const graph = parseWorkflowGraph(record);

  return {
    workflowId: record.id,
    name: record.name,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
    nodes: graph.nodes,
    edges: graph.edges,
  };
}
