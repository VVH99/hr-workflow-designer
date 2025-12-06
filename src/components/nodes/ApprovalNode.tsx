// Approval Node component
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../../workflow/types';
import { useWorkflow } from '../../context/WorkflowContext';

export default function ApprovalNode({ id, data }: NodeProps<ApprovalNodeData>) {
  const { setSelectedNodeId, deleteNode } = useWorkflow();
  
  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      className="workflow-node node-approval"
      style={{
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        cursor: 'pointer',
        minWidth: 180,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="node-label">
          <span className="node-icon">✅</span>
          <strong>{data.title || 'Approval'}</strong>
        </div>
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
      <div style={{ fontSize: 11, color: '#666', marginLeft: 24 }}>👥 {data.approverRole}</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
