import { notFound } from "next/navigation";

import { CanvasShell } from "@/components/workflow/canvas-shell";
import { workflowRouteParamsSchema } from "@/features/workflow/schemas";
import { getWorkflowByIdForUser } from "@/features/workflow/server/workflows";
import { requireAuth } from "@/lib/auth";

type WorkflowDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function WorkflowDetailPage({
  params,
}: WorkflowDetailPageProps) {
  const rawParams = await params;
  const parsedParams = workflowRouteParamsSchema.safeParse(rawParams);

  if (!parsedParams.success) {
    notFound();
  }

  const { id } = parsedParams.data;
  const clerkUserId = await requireAuth();
  const workflow = await getWorkflowByIdForUser(clerkUserId, id);

  if (!workflow) {
    notFound();
  }

  return <CanvasShell initialWorkflow={workflow} />;
}
