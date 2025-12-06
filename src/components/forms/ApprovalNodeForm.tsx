// Approval Node Form component
import type { ApprovalNodeData } from '../../workflow/types';

interface Props {
  data: ApprovalNodeData;
  onChange: (data: ApprovalNodeData) => void;
}

export default function ApprovalNodeForm({ data, onChange }: Props) {
  const update = (patch: Partial<ApprovalNodeData>) => onChange({ ...data, ...patch });

  return (
    <div className="inspector-section">
      <h3 className="inspector-title">✅ Approval Node</h3>
      
      <div>
        <label className="inspector-label">Title</label>
        <input
          type="text"
          className="inspector-input"
          value={data.title}
          onChange={e => update({ title: e.target.value })}
          placeholder="Enter approval title"
        />
      </div>
      
      <div>
        <label className="inspector-label">Approver Role</label>
        <input
          type="text"
          className="inspector-input"
          value={data.approverRole}
          onChange={e => update({ approverRole: e.target.value })}
          placeholder="e.g., Manager, HR"
        />
      </div>
      
      <div>
        <label className="inspector-label">Auto-approve Threshold (%)</label>
        <input
          type="number"
          className="inspector-input"
          min="0"
          max="100"
          value={data.autoApproveThreshold ?? ''}
          onChange={e =>
            update({
              autoApproveThreshold:
                e.target.value === '' ? undefined : Number(e.target.value),
            })
          }
          placeholder="Optional threshold"
        />
      </div>
    </div>
  );
}
