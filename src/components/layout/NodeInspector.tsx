// Node Inspector component
import { useWorkflow } from '../../context/WorkflowContext';
import type { WorkflowNodeData } from '../../workflow/types';
import StartNodeForm from '../forms/StartNodeForm';
import TaskNodeForm from '../forms/TaskNodeForm';
import ApprovalNodeForm from '../forms/ApprovalNodeForm';
import AutomatedNodeForm from '../forms/AutomatedNodeForm';
import EndNodeForm from '../forms/EndNodeForm';

export default function NodeInspector() {
  const { nodes, selectedNodeId, updateNodeData } = useWorkflow();

  const node = nodes.find(n => n.id === selectedNodeId);

  const handleChange = (newData: WorkflowNodeData) => {
    if (!node) return;
    updateNodeData(node.id, () => newData);
  };

  return (
    <aside className="node-inspector">
      {!node ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '24px 12px',
          color: '#94a3b8',
          fontSize: 13
        }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>👆</div>
          <p>Select a node to configure it</p>
        </div>
      ) : (
        <>
          <div style={{ 
            padding: '12px', 
            backgroundColor: '#f8fafc', 
            borderRadius: '6px',
            marginBottom: 12,
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4, textTransform: 'uppercase', fontWeight: 600 }}>
              Node ID
            </div>
            <code style={{ 
              backgroundColor: 'white',
              padding: '6px 8px',
              borderRadius: '4px',
              fontSize: 12,
              color: '#3b82f6',
              display: 'block',
              wordBreak: 'break-all',
              fontFamily: 'monospace'
            }}>
              {node.id}
            </code>
          </div>          {node.data.kind === 'start' && (
            <StartNodeForm data={node.data} onChange={handleChange as any} />
          )}
          {node.data.kind === 'task' && (
            <TaskNodeForm data={node.data} onChange={handleChange as any} />
          )}
          {node.data.kind === 'approval' && (
            <ApprovalNodeForm data={node.data} onChange={handleChange as any} />
          )}
          {node.data.kind === 'automated' && (
            <AutomatedNodeForm data={node.data} onChange={handleChange as any} />
          )}
          {node.data.kind === 'end' && (
            <EndNodeForm data={node.data} onChange={handleChange as any} />
          )}
        </>
      )}
    </aside>
  );
}
