import { ReactFlowCanvas } from "@/components/workflow/reactflow-canvas";
import type { WorkflowEditorState } from "@/features/workflow/types";

type CanvasShellProps = {
  initialWorkflow?: WorkflowEditorState | null;
  resetToBlank?: boolean;
};

export function CanvasShell({
  initialWorkflow,
  resetToBlank,
}: CanvasShellProps) {
  return (
    <section className="h-full w-full min-h-0 min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-inner shadow-black/40">
      <ReactFlowCanvas
        initialWorkflow={initialWorkflow}
        resetToBlank={resetToBlank}
      />
    </section>
  );
}
