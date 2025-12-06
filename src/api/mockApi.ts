import type {
  AutomationAction,
  SimulationRequest,
  SimulationResult,
  SimulationStep,
} from '../workflow/types';
import {
  findStartNodes,
  getOutgoingEdges,
  getIncomingEdges,
  detectCycles,
} from '../workflow/utils';

const AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

/**
 * Mock of GET /automations
 */
export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300);
  return AUTOMATIONS;
}

/**
 * Mock of POST /simulate
 *
 * Performs:
 * - Structural validation (Start node rules, End node presence, cycle detection)
 * - Simple execution: walks from Start following the first outgoing edge each time
 */
export async function simulateWorkflow(
  payload: SimulationRequest
): Promise<SimulationResult> {
  await delay(500);

  const { workflow } = payload;
  const { nodes, edges } = workflow;
  const errors: string[] = [];

  // --- 1) Start node rules ---
  const startNodes = findStartNodes(nodes);

  if (startNodes.length === 0) {
    errors.push('Workflow must contain a Start node.');
  } else if (startNodes.length > 1) {
    errors.push('Workflow must contain exactly one Start node.');
  }

  const startNode = startNodes[0];

  if (startNode) {
    const incomingToStart = getIncomingEdges(startNode.id, edges);
    if (incomingToStart.length > 0) {
      errors.push('Start node cannot have incoming edges.');
    }
  }

  // --- 2) Cycle detection ---
  const cycleInfo = detectCycles(nodes, edges);
  if (cycleInfo.hasCycle) {
    errors.push('Workflow contains a cycle. Cycles are not supported in this mock.');
  }

  // --- 3) End node presence (optional but nice) ---
  const endCount = nodes.filter(n => n.data.kind === 'end').length;
  if (endCount === 0) {
    errors.push('Workflow should contain at least one End node.');
  }

  if (errors.length) {
    return {
      ok: false,
      steps: [],
      errors,
    };
  }

  // --- 4) Simple "execution" from Start, following first outgoing edge each time ---
  const steps: SimulationStep[] = [];
  let current = startNode!;
  const visited = new Set<string>();

  while (current) {
    if (visited.has(current.id)) break; // safety guard
    visited.add(current.id);

    steps.push({
      nodeId: current.id,
      nodeLabel: current.data.label ?? current.data.kind,
      status: 'success',
      message: `Executed ${current.data.kind} step`,
      timestamp: new Date().toISOString(),
    });

    const outgoing = getOutgoingEdges(current.id, edges);
    if (!outgoing.length) break;

    const nextId = outgoing[0].target;
    const nextNode = nodes.find(n => n.id === nextId);
    if (!nextNode) break;

    current = nextNode;
  }

  return { ok: true, steps };
}
