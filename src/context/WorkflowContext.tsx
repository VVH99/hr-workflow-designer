// Workflow Context
import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from 'reactflow';
import type {
  NodeChange,
  EdgeChange,
  Connection,
  WorkflowNode,
  WorkflowEdge,
  WorkflowNodeData,
  WorkflowGraph,
} from '../workflow/types';

interface WorkflowContextValue {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId?: string;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (conn: Connection) => void;
  setSelectedNodeId: (id?: string) => void;
  updateNodeData: (id: string, updater: (data: WorkflowNodeData) => WorkflowNodeData) => void;
  addNode: (node: WorkflowNode) => void;
  deleteNode: (id: string) => void;
  deleteEdge: (id: string) => void;
  workflow: WorkflowGraph;
}

const WorkflowContext = createContext<WorkflowContextValue | null>(null);

export const useWorkflow = () => {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error('useWorkflow must be used inside WorkflowProvider');
  return ctx;
};

let idCounter = 1;
export const generateId = () => `node_${idCounter++}`;

const initialNodes: WorkflowNode[] = [
  {
    id: generateId(),
    type: 'start',
    position: { x: 100, y: 100 },
    data: {
      id: '',
      kind: 'start',
      label: 'Start',
      startTitle: 'Onboarding Start',
      metadata: [],
    },
  },
  {
    id: generateId(),
    type: 'end',
    position: { x: 500, y: 100 },
    data: {
      id: '',
      kind: 'end',
      label: 'End',
      endMessage: 'Completed',
      showSummary: true,
    },
  },
];

initialNodes.forEach(n => {
  (n.data as any).id = n.id;
});

const initialEdges: WorkflowEdge[] = [];

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [nodes, setNodes] = useState<WorkflowNode[]>(initialNodes);
  const [edges, setEdges] = useState<WorkflowEdge[]>(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | undefined>();

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(nds => applyNodeChanges(changes, nds));
    },
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(eds => applyEdgeChanges(changes, eds));
    },
    []
  );

  const onConnect = useCallback((conn: Connection) => {
    setEdges(eds => addEdge(conn, eds));
  }, []);

  const updateNodeData = useCallback(
    (id: string, updater: (data: WorkflowNodeData) => WorkflowNodeData) => {
      setNodes(nds =>
        nds.map(n =>
          n.id === id
            ? { ...n, data: updater(n.data) }
            : n
        )
      );
    },
    []
  );

  const addNode = useCallback((node: WorkflowNode) => {
    setNodes(nds => [...nds, node]);
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes(nds => nds.filter(n => n.id !== id));
    setEdges(eds => eds.filter(e => e.source !== id && e.target !== id));
    setSelectedNodeId(prev => (prev === id ? undefined : prev));
  }, []);

  const deleteEdge = useCallback((id: string) => {
    setEdges(eds => eds.filter(e => e.id !== id));
  }, []);

  const value: WorkflowContextValue = {
    nodes,
    edges,
    selectedNodeId,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNodeId,
    updateNodeData,
    addNode,
    deleteNode,
    deleteEdge,
    workflow: { nodes, edges },
  };

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  );
}
