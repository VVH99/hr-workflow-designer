// End Node component
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { EndNodeData } from '../../workflow/types';
import { useWorkflow } from '../../context/WorkflowContext';

export default function EndNode({ id, data }: NodeProps<EndNodeData>) {
  const { setSelectedNodeId, deleteNode } = useWorkflow();

  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      className="workflow-node node-end"
      style={{
        padding: '12px 14px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
      }}
    >
      <Handle type="target" position={Position.Left} />
      <span className="node-label">
        <span className="node-icon">🔴</span>
        {data.endMessage || 'End'}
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
    </div>
  );
}
