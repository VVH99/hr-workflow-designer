import { useCallback, useRef } from 'react';
import ReactFlow, {
  Controls,
  MiniMap,
  Background,
  useReactFlow,
} from 'reactflow';
import { useWorkflow } from '../../context/WorkflowContext';
import StartNode from '../nodes/StartNode';
import TaskNode from '../nodes/TaskNode';
import ApprovalNode from '../nodes/ApprovalNode';
import AutomatedNode from '../nodes/AutomatedNode';
import EndNode from '../nodes/EndNode';
import type { WorkflowNode } from '../../workflow/types';
import { generateId } from '../../context/WorkflowContext';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

type NodeKind = keyof typeof nodeTypes;

export default function WorkflowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNodeId,
    addNode,
  } = useWorkflow();

  const reactFlowWrapper = useRef<HTMLDivElement | null>(null);
  const reactFlow = useReactFlow();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeKind | '';
      if (!type) return;

      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = reactFlow.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const id = generateId();
      const node: WorkflowNode = {
        id,
        type,
        position,
        data: {
          id,
          kind: type,
          label: type.toUpperCase(),
        } as any,
      };

      // set type-specific defaults (same as Sidebar)
      switch (type) {
        case 'start':
          (node.data as any).startTitle = 'Start';
          (node.data as any).metadata = [];
          break;
        case 'task':
          (node.data as any).title = 'Task';
          (node.data as any).description = '';
          (node.data as any).assignee = '';
          (node.data as any).dueDate = '';
          (node.data as any).customFields = [];
          break;
        case 'approval':
          (node.data as any).title = 'Approval';
          (node.data as any).approverRole = 'Manager';
          (node.data as any).autoApproveThreshold = undefined;
          break;
        case 'automated':
          (node.data as any).title = 'Automation';
          (node.data as any).actionId = undefined;
          (node.data as any).actionParams = {};
          break;
        case 'end':
          (node.data as any).endMessage = 'Done';
          (node.data as any).showSummary = true;
          break;
      }

      addNode(node);
    },
    [addNode, reactFlow]
  );

  return (
    <div
      ref={reactFlowWrapper}
      style={{ flex: 1 }}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        onPaneClick={() => setSelectedNodeId(undefined)}
      >
        <Controls />
        <MiniMap />
        <Background gap={12} />
      </ReactFlow>
    </div>
  );
}
