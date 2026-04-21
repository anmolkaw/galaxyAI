import type {
  CropImageNodeData,
  ExtractFrameNodeData,
  LlmNodeData,
  TextNodeData,
  UploadImageNodeData,
  UploadVideoNodeData,
  WorkflowNode,
  WorkflowNodeDataByType,
  WorkflowNodeType,
  WorkflowPosition,
  WorkflowGraph,
} from "@/features/workflow/types";
import { WORKFLOW_NODE_LABELS } from "@/features/workflow/constants";

function createNodeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `node-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getTitleWithIndex(type: WorkflowNodeType, index: number): string {
  const baseTitle = WORKFLOW_NODE_LABELS[type];
  return index > 1 ? `${baseTitle} ${index}` : baseTitle;
}

export function getDefaultNodeData<TType extends WorkflowNodeType>(
  type: TType,
  titleIndex = 1,
): WorkflowNodeDataByType[TType] {
  const title = getTitleWithIndex(type, titleIndex);

  switch (type) {
    case "text": {
      const data: TextNodeData = {
        title,
        subtitle: "Text Input",
        status: "idle",
        text: "",
      };
      return data as WorkflowNodeDataByType[TType];
    }
    case "upload-image": {
      const data: UploadImageNodeData = {
        title,
        subtitle: "Image Source",
        status: "idle",
      };
      return data as WorkflowNodeDataByType[TType];
    }
    case "upload-video": {
      const data: UploadVideoNodeData = {
        title,
        subtitle: "Video Source",
        status: "idle",
      };
      return data as WorkflowNodeDataByType[TType];
    }
    case "run-llm": {
      const data: LlmNodeData = {
        title,
        subtitle: "Prompt + Vision",
        status: "idle",
        model: "gemini-2.0-flash",
        systemPrompt: "",
        userMessage: "",
        imagesInput: "",
        output: "",
      };
      return data as WorkflowNodeDataByType[TType];
    }
    case "crop-image": {
      const data: CropImageNodeData = {
        title,
        subtitle: "Crop Parameters",
        status: "idle",
        imageUrl: "",
        xPercent: 0,
        yPercent: 0,
        widthPercent: 100,
        heightPercent: 100,
      };
      return data as WorkflowNodeDataByType[TType];
    }
    case "extract-frame": {
      const data: ExtractFrameNodeData = {
        title,
        subtitle: "Frame Parameters",
        status: "idle",
        videoUrl: "",
        timestamp: "0",
      };
      return data as WorkflowNodeDataByType[TType];
    }
    default: {
      const neverType: never = type;
      throw new Error(`Unsupported workflow node type: ${neverType}`);
    }
  }
}

export function getNextNodePosition(existingNodes: WorkflowNode[]): WorkflowPosition {
  const nodeIndex = existingNodes.length;
  const columns = 3;
  const spacingX = 280;
  const spacingY = 190;

  return {
    x: 120 + (nodeIndex % columns) * spacingX,
    y: 80 + Math.floor(nodeIndex / columns) * spacingY,
  };
}

export function createWorkflowNode(
  type: WorkflowNodeType,
  position?: WorkflowPosition,
  existingNodes: WorkflowNode[] = [],
): WorkflowNode {
  const sameTypeCount = existingNodes.filter((node) => node.type === type).length;
  const nextTitleIndex = sameTypeCount + 1;

  return {
    id: createNodeId(),
    type,
    position: position ?? getNextNodePosition(existingNodes),
    data: getDefaultNodeData(type, nextTitleIndex),
  } as WorkflowNode;
}

export function createBlankWorkflowGraph(): WorkflowGraph {
  return {
    nodes: [createWorkflowNode("text", { x: 180, y: 140 })],
    edges: [],
  };
}
