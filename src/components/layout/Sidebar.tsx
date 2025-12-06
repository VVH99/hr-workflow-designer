import { generateId, useWorkflow } from '../../context/WorkflowContext';
import type { WorkflowNode } from '../../workflow/types';

const nodeDefs = [
  { kind: 'start', label: 'Start Node', type: 'start' },
  { kind: 'task', label: 'Task Node', type: 'task' },
  { kind: 'approval', label: 'Approval Node', type: 'approval' },
  { kind: 'automated', label: 'Automated Step', type: 'automated' },
  { kind: 'end', label: 'End Node', type: 'end' },
] as const;

type NodeKind = (typeof nodeDefs)[number]['kind'];

export default function Sidebar() {
  const { addNode } = useWorkflow();

  const createDefaultNode = (kind: NodeKind, position = { x: 300, y: 200 }): WorkflowNode => {
    const id = generateId();
    const base: WorkflowNode = {
      id,
      type: kind,
      position,
      data: {
        id,
        kind,
        label: kind.toUpperCase(),
      } as any,
    };

    switch (kind) {
      case 'start':
        (base.data as any).startTitle = 'Start';
        (base.data as any).metadata = [];
        break;
      case 'task':
        (base.data as any).title = 'Task';
        (base.data as any).description = '';
        (base.data as any).assignee = '';
        (base.data as any).dueDate = '';
        (base.data as any).customFields = [];
        break;
      case 'approval':
        (base.data as any).title = 'Approval';
        (base.data as any).approverRole = 'Manager';
        (base.data as any).autoApproveThreshold = undefined;
        break;
      case 'automated':
        (base.data as any).title = 'Automation';
        (base.data as any).actionId = undefined;
        (base.data as any).actionParams = {};
        break;
      case 'end':
        (base.data as any).endMessage = 'Done';
        (base.data as any).showSummary = true;
        break;
    }

    return base;
  };

  const handleAdd = (kind: NodeKind) => {
    const node = createDefaultNode(kind);
    addNode(node);
  };

  const onDragStart = (event: React.DragEvent<HTMLButtonElement>, kind: NodeKind) => {
    event.dataTransfer.setData('application/reactflow', kind);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">Node Palette</div>
      {nodeDefs.map(def => (
        <button
          key={def.kind}
          className="sidebar-node"
          type="button"
          onClick={() => handleAdd(def.kind)}
          draggable
          onDragStart={event => onDragStart(event, def.kind)}
        >
          {def.label}
        </button>
      ))}
      <p style={{ fontSize: 12, color: '#666' }}>
        Click to add, or drag a node onto the canvas.
      </p>
    </aside>
  );
}
