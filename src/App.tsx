import { ReactFlowProvider } from 'reactflow';
import { WorkflowProvider } from './context/WorkflowContext';
import Sidebar from './components/layout/Sidebar';
import WorkflowCanvas from './components/layout/WorkflowCanvas';
import NodeInspector from './components/layout/NodeInspector';
import SandboxPanel from './components/layout/SandboxPanel';
import 'reactflow/dist/style.css';
import './index.css';

export default function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <div className="app-root">
          <Sidebar />
          <main className="app-main">
            <WorkflowCanvas />
            <SandboxPanel />
          </main>
          <NodeInspector />
        </div>
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}
