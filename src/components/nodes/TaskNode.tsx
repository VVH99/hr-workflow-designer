// Task Node component
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../workflow/types';
import { useWorkflow } from '../../context/WorkflowContext';

export default function TaskNode({ id, data }: NodeProps<TaskNodeData>) {
  const { setSelectedNodeId, deleteNode } = useWorkflow();

  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      className="workflow-node node-task"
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
          <span className="node-icon">📝</span>
          <strong>{data.title || 'Task'}</strong>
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
      {data.assignee && (
        <div style={{ fontSize: 11, color: '#666', marginLeft: 24 }}>👤 {data.assignee}</div>
      )}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
