import {
  importWorkflowRequestSchema,
  workflowGraphSchema,
} from "@/features/workflow/schemas";
import type {
  WorkflowExportData,
  WorkflowGraph,
  WorkflowNode,
} from "@/features/workflow/types";

type GraphRecord = {
  nodesJson: unknown;
  edgesJson: unknown;
};

function stripRuntimeNodeData(node: WorkflowNode): WorkflowNode {
  const { onDataChange: _onDataChange, ...serializableData } = node.data;

  return {
    ...node,
    data: serializableData,
  } as WorkflowNode;
}

export function serializeWorkflowGraph(
  nodes: WorkflowNode[],
  edges: WorkflowGraph["edges"],
): WorkflowGraph {
  const sanitizedNodes = nodes.map(stripRuntimeNodeData);
  const parsed = workflowGraphSchema.parse({
    nodes: sanitizedNodes,
    edges,
  });

  return parsed as WorkflowGraph;
}

export function parseWorkflowGraph(record: GraphRecord): WorkflowGraph {
  const parsed = workflowGraphSchema.parse({
    nodes: record.nodesJson,
    edges: record.edgesJson,
  });

  return parsed as WorkflowGraph;
}

export function validateImportedWorkflowJson(payload: unknown): WorkflowExportData {
  const parsed = importWorkflowRequestSchema.parse(payload);

  return {
    name: parsed.name ?? "Imported Workflow",
    nodes: parsed.nodes as WorkflowNode[],
    edges: parsed.edges as WorkflowGraph["edges"],
  };
}
