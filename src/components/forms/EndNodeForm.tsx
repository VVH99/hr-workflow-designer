// End Node Form component
import type { EndNodeData } from '../../workflow/types';

interface Props {
  data: EndNodeData;
  onChange: (data: EndNodeData) => void;
}

export default function EndNodeForm({ data, onChange }: Props) {
  const update = (patch: Partial<EndNodeData>) => onChange({ ...data, ...patch });

  return (
    <div className="inspector-section">
      <h3 className="inspector-title">🔴 End Node</h3>
      
      <div>
        <label className="inspector-label">End Message</label>
        <input
          type="text"
          className="inspector-input"
          value={data.endMessage}
          onChange={e => update({ endMessage: e.target.value })}
          placeholder="e.g., Process completed"
        />
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
        <input
          type="checkbox"
          id="showSummary"
          checked={data.showSummary}
          onChange={e => update({ showSummary: e.target.checked })}
          style={{ width: 18, height: 18, cursor: 'pointer' }}
        />
        <label htmlFor="showSummary" style={{ cursor: 'pointer', fontSize: 13, fontWeight: 500, color: '#1e293b' }}>
          Show Summary Report
        </label>
      </div>
    </div>
  );
}
