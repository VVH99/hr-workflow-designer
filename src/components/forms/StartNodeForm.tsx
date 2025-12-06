// Start Node Form component
import type { StartNodeData } from '../../workflow/types';

interface Props {
  data: StartNodeData;
  onChange: (data: StartNodeData) => void;
}

export default function StartNodeForm({ data, onChange }: Props) {
  const update = (patch: Partial<StartNodeData>) => onChange({ ...data, ...patch });

  const updateMetadata = (index: number, key: 'key' | 'value', value: string) => {
    const next = [...data.metadata];
    next[index] = { ...next[index], [key]: value };
    update({ metadata: next });
  };

  const addMetadata = () => {
    update({ metadata: [...data.metadata, { key: '', value: '' }] });
  };

  const removeMetadata = (index: number) => {
    const next = data.metadata.filter((_, i) => i !== index);
    update({ metadata: next });
  };

  return (
    <div className="inspector-section">
      <h3 className="inspector-title">🟢 Start Node</h3>
      
      <div>
        <label className="inspector-label">Start Title</label>
        <input
          type="text"
          className="inspector-input"
          value={data.startTitle}
          onChange={e => update({ startTitle: e.target.value })}
          placeholder="Enter start title"
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <label className="inspector-label">Metadata</label>
          <button
            type="button"
            onClick={addMetadata}
            className="inspector-button"
            style={{ padding: '6px 12px', fontSize: 11 }}
          >
            + Add
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.metadata.map((pair, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <input
                type="text"
                className="inspector-input"
                placeholder="key"
                value={pair.key}
                onChange={e => updateMetadata(idx, 'key', e.target.value)}
                style={{ flex: 1 }}
              />
              <input
                type="text"
                className="inspector-input"
                placeholder="value"
                value={pair.value}
                onChange={e => updateMetadata(idx, 'value', e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                type="button"
                onClick={() => removeMetadata(idx)}
                className="node-delete-btn"
                style={{ marginTop: 2 }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
