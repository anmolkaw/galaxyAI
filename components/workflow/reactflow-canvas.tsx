"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type NodeTypes,
  type OnSelectionChangeFunc,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { useCallback, useEffect, useRef } from "react";

import { CropImageNode } from "@/components/workflow/nodes/crop-image-node";
import { ExtractFrameNode } from "@/components/workflow/nodes/extract-frame-node";
import { LlmNode } from "@/components/workflow/nodes/llm-node";
import { TextNode } from "@/components/workflow/nodes/text-node";
import { UploadImageNode } from "@/components/workflow/nodes/upload-image-node";
import { UploadVideoNode } from "@/components/workflow/nodes/upload-video-node";
import { createBlankWorkflowGraph } from "@/features/workflow/node-factory";
import { useWorkflowStore } from "@/features/workflow/store/workflow-store";
import type {
  OnNodeDataChange,
  WorkflowEdge,
  WorkflowEditorState,
  WorkflowNode,
} from "@/features/workflow/types";

const nodeTypes = {
  text: TextNode,
  "upload-image": UploadImageNode,
  "upload-video": UploadVideoNode,
  "run-llm": LlmNode,
  "crop-image": CropImageNode,
  "extract-frame": ExtractFrameNode,
} satisfies NodeTypes;

const deleteKeyCode: string[] = ["Backspace", "Delete"];
const fitViewOptions = { padding: 0.2 } as const;
const defaultViewport = { x: 0, y: 0, zoom: 1 } as const;

type ReactFlowCanvasProps = {
  initialWorkflow?: WorkflowEditorState | null | undefined;
  resetToBlank?: boolean | undefined;
};

function ReactFlowCanvasInner({
  initialWorkflow,
  resetToBlank,
}: ReactFlowCanvasProps) {
  const storedNodes = useWorkflowStore((state) => state.nodes);
  const storedEdges = useWorkflowStore((state) => state.edges);
  const setStoredNodes = useWorkflowStore((state) => state.setNodes);
  const setStoredEdges = useWorkflowStore((state) => state.setEdges);
  const setSelectedNodeIds = useWorkflowStore(
    (state) => state.setSelectedNodeIds,
  );
  const setCurrentWorkflowMeta = useWorkflowStore(
    (state) => state.setCurrentWorkflowMeta,
  );
  const hydrateWorkflowGraph = useWorkflowStore(
    (state) => state.hydrateWorkflowGraph,
  );
  const hydrateWorkflowEditorState = useWorkflowStore(
    (state) => state.hydrateWorkflowEditorState,
  );

  const [nodes, setNodes] = useNodesState<WorkflowNode>(storedNodes);
  const [edges, setEdges] = useEdgesState<WorkflowEdge>(storedEdges);
  const hydrationKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const hydrationKey = initialWorkflow
      ? `workflow:${initialWorkflow.workflowId}`
      : resetToBlank
        ? "blank"
        : null;

    if (!hydrationKey || hydrationKeyRef.current === hydrationKey) {
      return;
    }

    hydrationKeyRef.current = hydrationKey;

    if (initialWorkflow) {
      hydrateWorkflowEditorState(initialWorkflow);
      return;
    }

    if (resetToBlank) {
      setCurrentWorkflowMeta({
        id: null,
        name: "Untitled Workflow",
      });
      hydrateWorkflowGraph(createBlankWorkflowGraph());
    }
  }, [
    hydrateWorkflowEditorState,
    hydrateWorkflowGraph,
    initialWorkflow,
    resetToBlank,
    setCurrentWorkflowMeta,
  ]);

  const updateNodeData = useCallback<OnNodeDataChange<Record<string, unknown>>>(
    (nodeId, patch) => {
      setNodes((currentNodes) => {
        const nextNodes = currentNodes.map((node) => {
          if (node.id !== nodeId) {
            return node;
          }

          return {
            ...node,
            data: {
              ...node.data,
              ...patch,
            },
          } as WorkflowNode;
        });

        setStoredNodes(nextNodes);
        return nextNodes;
      });
    },
    [setNodes, setStoredNodes],
  );

  const withRuntimeHandlers = useCallback(
    (incomingNodes: WorkflowNode[]) =>
      incomingNodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          onDataChange: updateNodeData,
        },
      })) as WorkflowNode[],
    [updateNodeData],
  );

  useEffect(() => {
    setNodes(withRuntimeHandlers(storedNodes));
  }, [setNodes, storedNodes, withRuntimeHandlers]);

  useEffect(() => {
    setEdges(storedEdges);
  }, [setEdges, storedEdges]);

  const onNodesChange = useCallback(
    (changes: NodeChange<WorkflowNode>[]) => {
      setNodes((currentNodes) => {
        const nextNodes = applyNodeChanges(changes, currentNodes);
        setStoredNodes(nextNodes);
        return nextNodes;
      });
    },
    [setNodes, setStoredNodes],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange<WorkflowEdge>[]) => {
      setEdges((currentEdges) => {
        const nextEdges = applyEdgeChanges(changes, currentEdges);
        setStoredEdges(nextEdges);
        return nextEdges;
      });
    },
    [setEdges, setStoredEdges],
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((currentEdges) => {
        const nextEdges = addEdge(connection, currentEdges);
        setStoredEdges(nextEdges);
        return nextEdges;
      });
    },
    [setEdges, setStoredEdges],
  );

  const onSelectionChange = useCallback<OnSelectionChangeFunc>(
    ({ nodes: selectedNodes }) => {
      const selectedNodeIds = selectedNodes.map((node) => node.id);
      setSelectedNodeIds(selectedNodeIds);
    },
    [setSelectedNodeIds],
  );

  return (
    <div className="relative h-full w-full min-h-0 min-w-0 overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
      <ReactFlow<WorkflowNode, WorkflowEdge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        deleteKeyCode={deleteKeyCode}
        defaultViewport={defaultViewport}
        fitView
        fitViewOptions={fitViewOptions}
        className="h-full w-full bg-neutral-950"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#27272a"
        />
        <MiniMap
          pannable
          zoomable
          className="rounded-md border border-neutral-700 bg-neutral-900"
          maskColor="rgba(10, 10, 10, 0.75)"
        />
        <Controls className="rounded-md border border-neutral-700 bg-neutral-900" />
      </ReactFlow>
    </div>
  );
}

export function ReactFlowCanvas(props: ReactFlowCanvasProps) {
  return (
    <ReactFlowProvider>
      <ReactFlowCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
