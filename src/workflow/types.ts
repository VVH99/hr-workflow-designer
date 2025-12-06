// Workflow types
import type { Node, Edge, Connection } from 'reactflow';

export type NodeKind =
  | 'start'
  | 'task'
  | 'approval'
  | 'automated'
  | 'end';

export interface BaseNodeData {
  id: string;
  kind: NodeKind;
  label: string;
}

export interface MetadataKV {
  key: string;
  value: string;
}

/** Start Node */
export interface StartNodeData extends BaseNodeData {
  kind: 'start';
  startTitle: string;
  metadata: MetadataKV[];
}

/** Task Node */
export interface TaskNodeData extends BaseNodeData {
  kind: 'task';
  title: string;
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: MetadataKV[];
}

/** Approval Node */
export interface ApprovalNodeData extends BaseNodeData {
  kind: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold?: number;
}

/** Automated Step Node */
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export type ActionParamMap = Record<string, string>;

export interface AutomatedNodeData extends BaseNodeData {
  kind: 'automated';
  title: string;
  actionId?: string;
  actionParams: ActionParamMap;
}

/** End Node */
export interface EndNodeData extends BaseNodeData {
  kind: 'end';
  endMessage: string;
  showSummary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

/** Simulation */

export interface SimulationRequest {
  workflow: WorkflowGraph;
}

export interface SimulationStep {
  nodeId: string;
  nodeLabel: string;
  status: 'pending' | 'success' | 'error';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  ok: boolean;
  steps: SimulationStep[];
  errors?: string[];
}

export type { Connection };
