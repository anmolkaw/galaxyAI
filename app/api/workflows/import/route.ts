import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createWorkflowForUser } from "@/features/workflow/server/workflows";
import { validateImportedWorkflowJson } from "@/features/workflow/serialization";
import type { WorkflowEdge, WorkflowNode } from "@/features/workflow/types";
import { requireApiAuth } from "@/lib/auth";

function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function badRequestResponse(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const clerkUserId = await requireApiAuth();
    const payload = await request.json();
    const imported = validateImportedWorkflowJson(payload);

    const workflow = await createWorkflowForUser(clerkUserId, {
      name: imported.name,
      graph: {
        nodes: imported.nodes as WorkflowNode[],
        edges: imported.edges as WorkflowEdge[],
      },
    });

    return NextResponse.json({ workflow }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return unauthorizedResponse();
    }

    if (error instanceof ZodError) {
      return badRequestResponse(error.issues[0]?.message ?? "Invalid workflow JSON");
    }

    return NextResponse.json({ error: "Failed to import workflow" }, { status: 500 });
  }
}
