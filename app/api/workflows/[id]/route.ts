import { NextResponse } from "next/server";
import { ZodError } from "zod";

import {
  updateWorkflowRequestSchema,
  workflowRouteParamsSchema,
} from "@/features/workflow/schemas";
import {
  getWorkflowByIdForUser,
  updateWorkflowForUser,
} from "@/features/workflow/server/workflows";
import type {
  WorkflowEdge,
  WorkflowGraph,
  WorkflowNode,
} from "@/features/workflow/types";
import { requireApiAuth } from "@/lib/auth";

type WorkflowRouteContext = {
  params: Promise<{ id: string }>;
};

function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function notFoundResponse() {
  return NextResponse.json({ error: "Workflow not found" }, { status: 404 });
}

function badRequestResponse(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET(_request: Request, context: WorkflowRouteContext) {
  try {
    const clerkUserId = await requireApiAuth();
    const rawParams = await context.params;
    const { id } = workflowRouteParamsSchema.parse(rawParams);

    const workflow = await getWorkflowByIdForUser(clerkUserId, id);

    if (!workflow) {
      return notFoundResponse();
    }

    return NextResponse.json({ workflow });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return unauthorizedResponse();
    }

    if (error instanceof ZodError) {
      return badRequestResponse(error.issues[0]?.message ?? "Invalid workflow id");
    }

    return NextResponse.json({ error: "Failed to fetch workflow" }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: WorkflowRouteContext) {
  try {
    const clerkUserId = await requireApiAuth();
    const rawParams = await context.params;
    const { id } = workflowRouteParamsSchema.parse(rawParams);
    const payload = await request.json();
    const parsed = updateWorkflowRequestSchema.parse(payload);

    let graphInput: WorkflowGraph | undefined;

    if (parsed.nodes !== undefined || parsed.edges !== undefined) {
      const existing = await getWorkflowByIdForUser(clerkUserId, id);

      if (!existing) {
        return notFoundResponse();
      }

      graphInput = {
        nodes: (parsed.nodes ?? existing.nodes) as WorkflowNode[],
        edges: (parsed.edges ?? existing.edges) as WorkflowEdge[],
      };
    }

    const updateInput: {
      name?: string;
      graph?: WorkflowGraph;
    } = {};

    if (parsed.name !== undefined) {
      updateInput.name = parsed.name;
    }

    if (graphInput !== undefined) {
      updateInput.graph = graphInput;
    }

    const workflow = await updateWorkflowForUser(
      clerkUserId,
      id,
      updateInput,
    );

    if (!workflow) {
      return notFoundResponse();
    }

    return NextResponse.json({ workflow });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return unauthorizedResponse();
    }

    if (error instanceof ZodError) {
      return badRequestResponse(error.issues[0]?.message ?? "Invalid request payload");
    }

    return NextResponse.json({ error: "Failed to update workflow" }, { status: 500 });
  }
}
