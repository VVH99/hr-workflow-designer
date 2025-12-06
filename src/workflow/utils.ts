import type { WorkflowNode, WorkflowEdge } from './types';

/**
 * Return the first Start node (if any).
 */
export function findStartNode(nodes: WorkflowNode[]): WorkflowNode | undefined {
  return nodes.find(n => n.data.kind === 'start');
}

/**
 * Return all Start nodes.
 */
export function findStartNodes(nodes: WorkflowNode[]): WorkflowNode[] {
  return nodes.filter(n => n.data.kind === 'start');
}

/**
 * All outgoing edges from a given node.
 */
export function getOutgoingEdges(nodeId: string, edges: WorkflowEdge[]): WorkflowEdge[] {
  return edges.filter(e => e.source === nodeId);
}

/**
 * All incoming edges to a given node.
 */
export function getIncomingEdges(nodeId: string, edges: WorkflowEdge[]): WorkflowEdge[] {
  return edges.filter(e => e.target === nodeId);
}

/**
 * Very simple cycle detection using DFS.
 */
export function detectCycles(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): { hasCycle: boolean } {
  const adj: Record<string, string[]> = {};
  nodes.forEach(n => (adj[n.id] = []));
  edges.forEach(e => {
    if (!adj[e.source]) adj[e.source] = [];
    adj[e.source].push(e.target);
  });

  const visiting = new Set<string>();
  const visited = new Set<string>();

  const dfs = (id: string): boolean => {
    if (visiting.has(id)) return true; // back-edge → cycle
    if (visited.has(id)) return false;

    visiting.add(id);
    for (const next of adj[id] || []) {
      if (dfs(next)) return true;
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  };

  for (const n of nodes) {
    if (!visited.has(n.id) && dfs(n.id)) {
      return { hasCycle: true };
    }
  }

  return { hasCycle: false };
}
