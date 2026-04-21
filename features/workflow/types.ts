import type { Edge, Node, XYPosition } from "@xyflow/react";

export const WORKFLOW_NODE_TYPES = [
  "text",
  "upload-image",
  "upload-video",
  "run-llm",
  "crop-image",
  "extract-frame",
] as const;

export type WorkflowNodeType = (typeof WORKFLOW_NODE_TYPES)[number];

export type WorkflowNodeStatus = "idle" | "running" | "success" | "error";

type WorkflowNodeBaseData<TPatch extends object> = {
  title: string;
  subtitle?: string | undefined;
  status?: WorkflowNodeStatus | undefined;
  onDataChange?: OnNodeDataChange<TPatch> | undefined;
};

export type OnNodeDataChange<TPatch extends object> = (
  nodeId: string,
  patch: Partial<TPatch>,
) => void;

export type TextNodeEditableFields = {
  text: string;
};

export type UploadImageNodeEditableFields = {
  imageUrl?: string | undefined;
  fileName?: string | undefined;
};

export type UploadVideoNodeEditableFields = {
  videoUrl?: string | undefined;
  fileName?: string | undefined;
};

export type LlmNodeEditableFields = {
  model: string;
  systemPrompt?: string | undefined;
  userMessage: string;
  imagesInput?: string | undefined;
  output?: string | undefined;
};

export type CropImageNodeEditableFields = {
  imageUrl?: string | undefined;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
  outputImageUrl?: string | undefined;
};

export type ExtractFrameNodeEditableFields = {
  videoUrl?: string | undefined;
  timestamp: string;
  outputImageUrl?: string | undefined;
};

export type TextNodeData = WorkflowNodeBaseData<TextNodeEditableFields> &
  TextNodeEditableFields;

export type UploadImageNodeData =
  WorkflowNodeBaseData<UploadImageNodeEditableFields> &
    UploadImageNodeEditableFields;

export type UploadVideoNodeData =
  WorkflowNodeBaseData<UploadVideoNodeEditableFields> &
    UploadVideoNodeEditableFields;

export type LlmNodeData = WorkflowNodeBaseData<LlmNodeEditableFields> &
  LlmNodeEditableFields;

export type CropImageNodeData =
  WorkflowNodeBaseData<CropImageNodeEditableFields> &
    CropImageNodeEditableFields;

export type ExtractFrameNodeData =
  WorkflowNodeBaseData<ExtractFrameNodeEditableFields> &
    ExtractFrameNodeEditableFields;

export type WorkflowNodeDataByType = {
  text: TextNodeData;
  "upload-image": UploadImageNodeData;
  "upload-video": UploadVideoNodeData;
  "run-llm": LlmNodeData;
  "crop-image": CropImageNodeData;
  "extract-frame": ExtractFrameNodeData;
};

export type TextWorkflowNode = Node<TextNodeData, "text">;
export type UploadImageWorkflowNode = Node<UploadImageNodeData, "upload-image">;
export type UploadVideoWorkflowNode = Node<UploadVideoNodeData, "upload-video">;
export type LlmWorkflowNode = Node<LlmNodeData, "run-llm">;
export type CropImageWorkflowNode = Node<CropImageNodeData, "crop-image">;
export type ExtractFrameWorkflowNode = Node<
  ExtractFrameNodeData,
  "extract-frame"
>;

export type WorkflowNode =
  | TextWorkflowNode
  | UploadImageWorkflowNode
  | UploadVideoWorkflowNode
  | LlmWorkflowNode
  | CropImageWorkflowNode
  | ExtractFrameWorkflowNode;

export type WorkflowNodeData = WorkflowNode["data"];
export type WorkflowEdge = Edge;
export type WorkflowPosition = XYPosition;
export type WorkflowGraph = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export type WorkflowSummary = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type WorkflowMeta = {
  id: string | null;
  name: string;
};

export type WorkflowEditorState = WorkflowGraph & {
  workflowId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type WorkflowExportData = {
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export type WorkflowRunScope = "full" | "selected" | "single";

export type WorkflowRunStatus = "running" | "success" | "failed" | "partial";

export type WorkflowExecutionStatus = "idle" | "queued" | "running" | "done" | "error";

export type WorkflowDocument = {
  id: string;
  clerkUserId: string;
  name: string;
  nodesJson: unknown;
  edgesJson: unknown;
  createdAt: string;
  updatedAt: string;
};
