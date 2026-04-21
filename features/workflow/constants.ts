import type { WorkflowNodeType } from "@/features/workflow/types";

export const QUICK_ACCESS_NODE_TYPES: ReadonlyArray<{
  type: WorkflowNodeType;
  label: string;
}> = [
  { type: "text", label: "Text" },
  { type: "upload-image", label: "Upload Image" },
  { type: "upload-video", label: "Upload Video" },
  { type: "run-llm", label: "Run Any LLM" },
  { type: "crop-image", label: "Crop Image" },
  { type: "extract-frame", label: "Extract Frame" },
];

export const WORKFLOW_NODE_LABELS: Record<WorkflowNodeType, string> = {
  text: "Text",
  "upload-image": "Upload Image",
  "upload-video": "Upload Video",
  "run-llm": "Run Any LLM",
  "crop-image": "Crop Image",
  "extract-frame": "Extract Frame",
};

export const LLM_MODEL_OPTIONS = [
  "gemini-2.0-flash",
  "gemini-1.5-pro",
  "gemini-1.5-flash",
] as const;
