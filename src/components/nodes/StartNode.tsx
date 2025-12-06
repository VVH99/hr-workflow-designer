// Start Node component
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { StartNodeData } from '../../workflow/types';
import { useWorkflow } from '../../context/WorkflowContext';

export default function StartNode({ id, data }: NodeProps<StartNodeData>) {
  const { setSelectedNodeId, deleteNode } = useWorkflow();

  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      className="workflow-node node-start"
      style={{
        padding: '12px 14px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
      }}
    >
      <span className="node-label">
        <span className="node-icon">🟢</span>
        {data.startTitle || 'Start'}
      </span>
      <button
        type="button"
        onClick={e => {
          e.stopPropagation();
          deleteNode(id);
        }}
        className="node-delete-btn"
      >
        ✕
      </button>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
