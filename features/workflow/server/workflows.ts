import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { toWorkflowEditorState, toWorkflowSummary } from "@/features/workflow/mappers";
import { serializeWorkflowGraph } from "@/features/workflow/serialization";
import type {
  WorkflowEditorState,
  WorkflowGraph,
  WorkflowSummary,
} from "@/features/workflow/types";

type WorkflowMutationInput = {
  name: string;
  graph: WorkflowGraph;
};

function toJsonValue(value: unknown): Prisma.InputJsonValue {
  return value as Prisma.InputJsonValue;
}

async function ensureWorkflowOwner(clerkUserId: string) {
  await prisma.user.upsert({
    where: { clerkUserId },
    update: {},
    create: {
      clerkUserId,
    },
  });
}

export async function listWorkflowsForUser(
  clerkUserId: string,
): Promise<WorkflowSummary[]> {
  const workflows = await prisma.workflow.findMany({
    where: { clerkUserId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return workflows.map(toWorkflowSummary);
}

export async function createWorkflowForUser(
  clerkUserId: string,
  input: WorkflowMutationInput,
): Promise<WorkflowEditorState> {
  await ensureWorkflowOwner(clerkUserId);

  const graph = serializeWorkflowGraph(input.graph.nodes, input.graph.edges);

  const workflow = await prisma.workflow.create({
    data: {
      clerkUserId,
      name: input.name,
      nodesJson: toJsonValue(graph.nodes),
      edgesJson: toJsonValue(graph.edges),
    },
    select: {
      id: true,
      name: true,
      nodesJson: true,
      edgesJson: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return toWorkflowEditorState(workflow);
}

export async function getWorkflowByIdForUser(
  clerkUserId: string,
  workflowId: string,
): Promise<WorkflowEditorState | null> {
  const workflow = await prisma.workflow.findFirst({
    where: {
      id: workflowId,
      clerkUserId,
    },
    select: {
      id: true,
      name: true,
      nodesJson: true,
      edgesJson: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!workflow) {
    return null;
  }

  return toWorkflowEditorState(workflow);
}

export async function updateWorkflowForUser(
  clerkUserId: string,
  workflowId: string,
  input: Partial<WorkflowMutationInput>,
): Promise<WorkflowEditorState | null> {
  const existing = await prisma.workflow.findFirst({
    where: {
      id: workflowId,
      clerkUserId,
    },
    select: { id: true },
  });

  if (!existing) {
    return null;
  }

  const updateData: {
    name?: string;
    nodesJson?: Prisma.InputJsonValue;
    edgesJson?: Prisma.InputJsonValue;
  } = {};

  if (input.name !== undefined) {
    updateData.name = input.name;
  }

  if (input.graph !== undefined) {
    const graph = serializeWorkflowGraph(input.graph.nodes, input.graph.edges);
    updateData.nodesJson = toJsonValue(graph.nodes);
    updateData.edgesJson = toJsonValue(graph.edges);
  }

  const workflow = await prisma.workflow.update({
    where: {
      id: workflowId,
    },
    data: updateData,
    select: {
      id: true,
      name: true,
      nodesJson: true,
      edgesJson: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return toWorkflowEditorState(workflow);
}
