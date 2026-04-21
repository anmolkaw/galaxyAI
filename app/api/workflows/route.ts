import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createWorkflowRequestSchema } from "@/features/workflow/schemas";
import {
  createWorkflowForUser,
  listWorkflowsForUser,
} from "@/features/workflow/server/workflows";
import type { WorkflowEdge, WorkflowNode } from "@/features/workflow/types";
import { requireApiAuth } from "@/lib/auth";

function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function badRequestResponse(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET() {
  try {
    const clerkUserId = await requireApiAuth();
    const workflows = await listWorkflowsForUser(clerkUserId);

    return NextResponse.json({ workflows });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return unauthorizedResponse();
    }

    return NextResponse.json({ error: "Failed to list workflows" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const clerkUserId = await requireApiAuth();
    const payload = await request.json();
    const parsed = createWorkflowRequestSchema.parse(payload);

    const workflow = await createWorkflowForUser(clerkUserId, {
      name: parsed.name,
      graph: {
        nodes: parsed.nodes as WorkflowNode[],
        edges: parsed.edges as WorkflowEdge[],
      },
    });

    return NextResponse.json({ workflow }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return unauthorizedResponse();
    }

    if (error instanceof ZodError) {
      return badRequestResponse(error.issues[0]?.message ?? "Invalid request payload");
    }

    return NextResponse.json({ error: "Failed to create workflow" }, { status: 500 });
  }
}
