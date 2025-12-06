// Sandbox Panel component
import { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { simulateWorkflow } from '../../api/mockApi';
import type { SimulationResult } from '../../workflow/types';

export default function SandboxPanel() {
  const { workflow } = useWorkflow();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleRun = async () => {
    setLoading(true);
    try {
      const res = await simulateWorkflow({ workflow });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="sandbox-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 12 }}>
        <div>
          <h3 className="sandbox-title">🧪 Workflow Sandbox</h3>
          <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Test and simulate your workflow</p>
        </div>
        <button
          type="button"
          onClick={handleRun}
          disabled={loading}
          className="inspector-button"
          style={{
            padding: '10px 16px',
            whiteSpace: 'nowrap',
            opacity: loading ? 0.6 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '⏳ Simulating…' : '▶️ Run Simulation'}
        </button>
      </div>

      <div style={{ 
        backgroundColor: '#f1f5f9', 
        borderRadius: '8px', 
        padding: 0,
        marginBottom: 12,
        overflow: 'hidden',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          padding: '8px 12px',
          fontSize: 11,
          fontFamily: 'monospace',
          fontWeight: 600,
          borderBottom: '1px solid #1e293b'
        }}>
          Workflow JSON
        </div>
        <pre style={{ 
          fontSize: 11, 
          maxHeight: 120, 
          overflow: 'auto', 
          background: '#0f172a',
          color: '#e2e8f0',
          padding: '12px',
          margin: 0,
          fontFamily: 'monospace',
          lineHeight: '1.5'
        }}>
          {JSON.stringify(workflow, null, 2)}
        </pre>
      </div>

      {result && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {!result.ok && (
            <div style={{ 
              backgroundColor: '#fee2e2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              padding: '12px',
              color: '#7f1d1d'
            }}>
              <div style={{ fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>❌</span> Validation Errors
              </div>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 12 }}>
                {result.errors?.map((e, idx) => (
                  <li key={idx} style={{ marginBottom: 4, lineHeight: 1.4 }}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          {result.ok && (
            <div style={{ 
              backgroundColor: '#f0fdf4',
              border: '1px solid #dcfce7',
              borderRadius: '8px',
              padding: '12px',
              color: '#15803d'
            }}>
              <div style={{ fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>✅</span> Execution Log
              </div>
              <ol style={{ margin: 0, paddingLeft: 20, fontSize: 12 }}>
                {result.steps.map((step, idx) => (
                  <li key={step.timestamp} style={{ marginBottom: 6, lineHeight: 1.5 }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: 'rgba(255, 255, 255, 0.5)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      marginRight: 6,
                      fontSize: 10,
                      fontWeight: 500
                    }}>
                      {step.status === 'success' && '✓'}
                      {step.status === 'error' && '✗'}
                      {step.status === 'pending' && '⧖'}
                      {step.nodeId.substring(0, 8)}
                    </span>
                    <strong>{step.nodeLabel}</strong> → {step.message}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
