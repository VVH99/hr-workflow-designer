// Task Node Form component
import type { TaskNodeData } from '../../workflow/types';

interface Props {
  data: TaskNodeData;
  onChange: (data: TaskNodeData) => void;
}

export default function TaskNodeForm({ data, onChange }: Props) {
  const update = (patch: Partial<TaskNodeData>) => onChange({ ...data, ...patch });

  const updateField = (index: number, key: 'key' | 'value', value: string) => {
    const next = [...data.customFields];
    next[index] = { ...next[index], [key]: value };
    update({ customFields: next });
  };

  const addField = () => {
    update({ customFields: [...data.customFields, { key: '', value: '' }] });
  };

  const removeField = (index: number) => {
    update({ customFields: data.customFields.filter((_, i) => i !== index) });
  };

  return (
    <div className="inspector-section">
      <h3 className="inspector-title">📝 Task Node</h3>
      
      <div>
        <label className="inspector-label">Title *</label>
        <input
          type="text"
          className="inspector-input"
          value={data.title}
          onChange={e => update({ title: e.target.value })}
          placeholder="Enter task title"
          required
        />
      </div>
      
      <div>
        <label className="inspector-label">Description</label>
        <textarea
          className="inspector-textarea"
          value={data.description ?? ''}
          onChange={e => update({ description: e.target.value })}
          placeholder="Enter task description"
          rows={3}
        />
      </div>
      
      <div>
        <label className="inspector-label">Assignee</label>
        <input
          type="text"
          className="inspector-input"
          value={data.assignee ?? ''}
          onChange={e => update({ assignee: e.target.value })}
          placeholder="Assign to user"
        />
      </div>
      
      <div>
        <label className="inspector-label">Due Date</label>
        <input
          type="date"
          className="inspector-input"
          value={data.dueDate ?? ''}
          onChange={e => update({ dueDate: e.target.value })}
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <label className="inspector-label">Custom Fields</label>
          <button
            type="button"
            onClick={addField}
            className="inspector-button"
            style={{ padding: '6px 12px', fontSize: 11 }}
          >
            + Add
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.customFields.map((field, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <input
                type="text"
                className="inspector-input"
                placeholder="field name"
                value={field.key}
                onChange={e => updateField(idx, 'key', e.target.value)}
                style={{ flex: 1 }}
              />
              <input
                type="text"
                className="inspector-input"
                placeholder="field value"
                value={field.value}
                onChange={e => updateField(idx, 'value', e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                type="button"
                onClick={() => removeField(idx)}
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
