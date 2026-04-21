import { z } from "zod";

import { LLM_MODEL_OPTIONS } from "@/features/workflow/constants";
import { WORKFLOW_HANDLE_ID_LIST } from "@/features/workflow/handles";

export const workflowNodeTypeSchema = z.enum([
  "text",
  "upload-image",
  "upload-video",
  "run-llm",
  "crop-image",
  "extract-frame",
]);

export const workflowNodeStatusSchema = z.enum([
  "idle",
  "running",
  "success",
  "error",
]);

const workflowNodeBaseDataSchema = z.object({
  title: z.string().min(1).max(120),
  subtitle: z.string().min(1).max(120).optional(),
  status: workflowNodeStatusSchema.optional(),
});

export const textNodeDataSchema = workflowNodeBaseDataSchema.extend({
  text: z.string(),
});

export const uploadImageNodeDataSchema = workflowNodeBaseDataSchema.extend({
  imageUrl: z.string().url().optional(),
  fileName: z.string().min(1).max(255).optional(),
});

export const uploadVideoNodeDataSchema = workflowNodeBaseDataSchema.extend({
  videoUrl: z.string().url().optional(),
  fileName: z.string().min(1).max(255).optional(),
});

export const llmNodeDataSchema = workflowNodeBaseDataSchema.extend({
  model: z.enum(LLM_MODEL_OPTIONS),
  systemPrompt: z.string().optional(),
  userMessage: z.string(),
  imagesInput: z.string().optional(),
  output: z.string().optional(),
});

export const cropImageNodeDataSchema = workflowNodeBaseDataSchema.extend({
  imageUrl: z.string().url().optional(),
  xPercent: z.number(),
  yPercent: z.number(),
  widthPercent: z.number(),
  heightPercent: z.number(),
  outputImageUrl: z.string().url().optional(),
});

export const extractFrameNodeDataSchema = workflowNodeBaseDataSchema.extend({
  videoUrl: z.string().url().optional(),
  timestamp: z.string(),
  outputImageUrl: z.string().url().optional(),
});

const workflowPositionSchema = z.object({
  x: z.number(),
  y: z.number(),
});

const workflowNodeBaseSchema = z.object({
  id: z.string().min(1),
  position: workflowPositionSchema,
});

export const textNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("text"),
  data: textNodeDataSchema,
});

export const uploadImageNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("upload-image"),
  data: uploadImageNodeDataSchema,
});

export const uploadVideoNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("upload-video"),
  data: uploadVideoNodeDataSchema,
});

export const llmNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("run-llm"),
  data: llmNodeDataSchema,
});

export const cropImageNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("crop-image"),
  data: cropImageNodeDataSchema,
});

export const extractFrameNodeSchema = workflowNodeBaseSchema.extend({
  type: z.literal("extract-frame"),
  data: extractFrameNodeDataSchema,
});

export const workflowNodeSchema = z.discriminatedUnion("type", [
  textNodeSchema,
  uploadImageNodeSchema,
  uploadVideoNodeSchema,
  llmNodeSchema,
  cropImageNodeSchema,
  extractFrameNodeSchema,
]);

export const workflowEdgeSchema = z.object({
  id: z.string().min(1),
  source: z.string().min(1),
  target: z.string().min(1),
  sourceHandle: z.enum(WORKFLOW_HANDLE_ID_LIST).optional(),
  targetHandle: z.enum(WORKFLOW_HANDLE_ID_LIST).optional(),
});

export const workflowGraphSchema = z.object({
  nodes: z.array(workflowNodeSchema),
  edges: z.array(workflowEdgeSchema),
});

export const workflowSummarySchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1).max(255),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const workflowEditorStateSchema = workflowGraphSchema.extend({
  workflowId: z.string().cuid(),
  name: z.string().min(1).max(255),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createWorkflowRequestSchema = z.object({
  name: z.string().trim().min(1).max(255),
  nodes: z.array(workflowNodeSchema),
  edges: z.array(workflowEdgeSchema),
});

export const updateWorkflowRequestSchema = z
  .object({
    name: z.string().trim().min(1).max(255).optional(),
    nodes: z.array(workflowNodeSchema).optional(),
    edges: z.array(workflowEdgeSchema).optional(),
  })
  .refine(
    (value) =>
      value.name !== undefined ||
      value.nodes !== undefined ||
      value.edges !== undefined,
    {
      message: "At least one field is required",
      path: [],
    },
  );

export const importWorkflowRequestSchema = z.object({
  name: z.string().trim().min(1).max(255).optional(),
  nodes: z.array(workflowNodeSchema),
  edges: z.array(workflowEdgeSchema),
});

export const workflowRouteParamsSchema = z.object({
  id: z.string().cuid(),
});

export const workflowDocumentSchema = z.object({
  id: z.string().cuid(),
  clerkUserId: z.string().min(1),
  name: z.string().min(1).max(255),
  nodesJson: z.array(workflowNodeSchema),
  edgesJson: z.array(workflowEdgeSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type WorkflowNodeType = z.infer<typeof workflowNodeTypeSchema>;
export type WorkflowDocument = z.infer<typeof workflowDocumentSchema>;
export type WorkflowGraphSchemaType = z.infer<typeof workflowGraphSchema>;
export type WorkflowSummarySchemaType = z.infer<typeof workflowSummarySchema>;
export type WorkflowEditorStateSchemaType = z.infer<
  typeof workflowEditorStateSchema
>;
