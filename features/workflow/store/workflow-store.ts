import { create } from "zustand";

import { createBlankWorkflowGraph } from "@/features/workflow/node-factory";
import type {
  WorkflowEdge,
  WorkflowEditorState,
  WorkflowGraph,
  WorkflowMeta,
  WorkflowNode,
} from "@/features/workflow/types";

type WorkflowStoreState = {
  selectedNodeIds: string[];
  leftSidebarSearch: string;
  isRightSidebarOpen: boolean;
  currentWorkflowId: string | null;
  currentWorkflowName: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  setSelectedNodeIds: (nodeIds: string[]) => void;
  setLeftSidebarSearch: (value: string) => void;
  toggleRightSidebar: () => void;
  setCurrentWorkflowMeta: (meta: WorkflowMeta) => void;
  setCurrentWorkflowName: (name: string) => void;
  hydrateWorkflowGraph: (graph: WorkflowGraph) => void;
  hydrateWorkflowEditorState: (state: WorkflowEditorState) => void;
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  resetUiState: () => void;
};

const initialWorkflowGraph = createBlankWorkflowGraph();

const initialWorkflowUiState: Pick<
  WorkflowStoreState,
  | "selectedNodeIds"
  | "leftSidebarSearch"
  | "isRightSidebarOpen"
  | "currentWorkflowId"
  | "currentWorkflowName"
  | "nodes"
  | "edges"
> = {
  selectedNodeIds: [],
  leftSidebarSearch: "",
  isRightSidebarOpen: true,
  currentWorkflowId: null,
  currentWorkflowName: "Untitled Workflow",
  nodes: initialWorkflowGraph.nodes,
  edges: initialWorkflowGraph.edges,
};

export const useWorkflowStore = create<WorkflowStoreState>((set) => ({
  ...initialWorkflowUiState,
  setSelectedNodeIds: (nodeIds) => set({ selectedNodeIds: nodeIds }),
  setLeftSidebarSearch: (value) => set({ leftSidebarSearch: value }),
  toggleRightSidebar: () =>
    set((state) => ({ isRightSidebarOpen: !state.isRightSidebarOpen })),
  setCurrentWorkflowMeta: (meta) =>
    set({
      currentWorkflowId: meta.id,
      currentWorkflowName: meta.name,
    }),
  setCurrentWorkflowName: (name) => set({ currentWorkflowName: name }),
  hydrateWorkflowGraph: (graph) =>
    set({
      nodes: graph.nodes,
      edges: graph.edges,
    }),
  hydrateWorkflowEditorState: (state) =>
    set({
      currentWorkflowId: state.workflowId,
      currentWorkflowName: state.name,
      nodes: state.nodes,
      edges: state.edges,
    }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  resetUiState: () => set(initialWorkflowUiState),
}));
