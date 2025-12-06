// Automated Node Form component
import { useEffect, useState } from 'react';
import type { AutomatedNodeData, AutomationAction } from '../../workflow/types';
import { getAutomations } from '../../api/mockApi';

interface Props {
  data: AutomatedNodeData;
  onChange: (data: AutomatedNodeData) => void;
}

export default function AutomatedNodeForm({ data, onChange }: Props) {
  const [actions, setActions] = useState<AutomationAction[]>([]);

  useEffect(() => {
    getAutomations().then(setActions);
  }, []);

  const update = (patch: Partial<AutomatedNodeData>) => onChange({ ...data, ...patch });

  const selectedAction = actions.find(a => a.id === data.actionId);

  const updateParam = (name: string, value: string) => {
    update({ actionParams: { ...data.actionParams, [name]: value } });
  };

  const handleActionChange = (id: string) => {
    const action = actions.find(a => a.id === id);
    if (!action) return;
    const params: Record<string, string> = {};
    action.params.forEach(p => (params[p] = ''));
    update({ actionId: id, actionParams: params });
  };

  return (
    <div className="inspector-section">
      <h3 className="inspector-title">⚙️ Automated Step</h3>
      
      <div>
        <label className="inspector-label">Title</label>
        <input
          type="text"
          className="inspector-input"
          value={data.title}
          onChange={e => update({ title: e.target.value })}
          placeholder="Enter automation title"
        />
      </div>

      <div>
        <label className="inspector-label">Action</label>
        <select
          className="inspector-select"
          value={data.actionId ?? ''}
          onChange={e => handleActionChange(e.target.value)}
        >
          <option value="">Select an action</option>
          {actions.map(action => (
            <option key={action.id} value={action.id}>
              {action.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="inspector-label">Action Parameters</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selectedAction.params.map(paramName => (
              <div key={paramName}>
                <label className="inspector-label" style={{ fontSize: 11, marginBottom: 4 }}>
                  {paramName}
                </label>
                <input
                  type="text"
                  className="inspector-input"
                  value={data.actionParams[paramName] ?? ''}
                  onChange={e => updateParam(paramName, e.target.value)}
                  placeholder={`Enter ${paramName}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
