# HR Workflow Designer

A modern, professional web application for designing, visualizing, and simulating HR workflows with a drag-and-drop interface. Built with React, TypeScript, and React Flow.

![Version](https://img.shields.io/badge/version-0.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [How to Run](#how-to-run)
- [Project Structure](#project-structure)
- [Design Decisions](#design-decisions)
- [Completed Features](#completed-features)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Visual Workflow Design**: Drag-and-drop interface to create HR workflows
- **Node Types**: 
  - 🟢 Start Node - Begin workflow execution
  - 📝 Task Node - Assign work to employees
  - ✅ Approval Node - Add approval gates with role-based access
  - ⚙️ Automated Node - Integrate automated actions
  - 🔴 End Node - Terminate workflow with summary
- **Professional UI**: Modern, gradient-based design with smooth animations
- **Mobile Responsive**: Fully responsive layout for desktop, tablet, and mobile
- **Real-time Editing**: Edit node properties with live preview
- **Workflow Simulation**: Test workflows with execution logging
- **JSON Export**: View and export workflow as JSON

## 🏗️ Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────┐
│          React Application (Vite)           │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Sidebar  │  │  Canvas  │  │Inspector │ │
│  │          │  │          │  │          │ │
│  │ Node     │  │ Workflow │  │ Node     │ │
│  │Palette   │  │ Nodes &  │  │Config    │ │
│  │          │  │ Edges    │  │Form      │ │
│  └──────────┘  └──────────┘  └──────────┘ │
│                                             │
│  ┌──────────────────────────────────────┐  │
│  │      Sandbox Panel (Simulation)      │  │
│  │  - Run Simulation                    │  │
│  │  - View Execution Logs               │  │
│  └──────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
         │
         ├─ React Flow (Node & Edge Management)
         ├─ WorkflowContext (State Management)
         ├─ Mock API (Workflow Simulation)
         └─ Tailwind CSS (Styling)
```

### Folder Structure

```
src/
├── api/
│   └── mockApi.ts                 # Mock API for simulations & automation actions
├── workflow/
│   ├── types.ts                   # TypeScript interfaces for workflow data
│   ├── utils.ts                   # Utility functions for workflow operations
│   └── validation.ts              # Workflow validation logic
├── context/
│   └── WorkflowContext.tsx        # Global state management (React Context)
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx            # Node palette & drag-drop source
│   │   ├── WorkflowCanvas.tsx     # React Flow canvas container
│   │   ├── NodeInspector.tsx      # Node properties inspector
│   │   └── SandboxPanel.tsx       # Workflow simulation interface
│   ├── nodes/
│   │   ├── StartNode.tsx          # Start node component
│   │   ├── TaskNode.tsx           # Task node component
│   │   ├── ApprovalNode.tsx       # Approval node component
│   │   ├── AutomatedNode.tsx      # Automated action node component
│   │   └── EndNode.tsx            # End node component
│   └── forms/
│       ├── StartNodeForm.tsx      # Start node config form
│       ├── TaskNodeForm.tsx       # Task node config form
│       ├── ApprovalNodeForm.tsx   # Approval node config form
│       ├── AutomatedNodeForm.tsx  # Automated node config form
│       └── EndNodeForm.tsx        # End node config form
├── App.tsx                        # Root application component
├── main.tsx                       # Application entry point
└── index.css                      # Global styles (responsive design)
```

### State Management Flow

```
WorkflowProvider (Context)
    │
    ├─ nodes: WorkflowNode[]
    ├─ edges: WorkflowEdge[]
    ├─ selectedNodeId: string | undefined
    │
    ├─ Actions:
    │   ├─ onNodesChange(changes)
    │   ├─ onEdgesChange(changes)
    │   ├─ onConnect(connection)
    │   ├─ setSelectedNodeId(id)
    │   ├─ updateNodeData(id, updater)
    │   ├─ deleteNode(id)
    │   └─ deleteEdge(id)
    │
    └─ Consumers:
        ├─ WorkflowCanvas (reads/writes nodes & edges)
        ├─ NodeInspector (reads/writes selectedNode)
        └─ SandboxPanel (reads workflow for simulation)
```

### Core Components

- **`src/context/WorkflowContext.tsx`**  
  Central state management with Redux-like pattern. Wraps React Flow's `onNodesChange`, `onEdgesChange`, `onConnect` and exposes `updateNodeData`, `addNode`, `deleteNode`, and other actions.

- **`src/workflow/types.ts`**  
  Strongly-typed node data models for each node type (Start, Task, Approval, Automated, End), plus edge and simulation types.

- **`src/api/mockApi.ts`**  
  Frontend-only async mocks for:
  - `getAutomations()` – returns predefined automation actions
  - `simulateWorkflow()` – validates graph structure, walks from Start node through execution path, returns step-by-step log

- **Layout Components (`src/components/layout/*`)**
  - `Sidebar.tsx` – draggable node palette for creating nodes
  - `WorkflowCanvas.tsx` – React Flow canvas with custom node components and edge rendering
  - `NodeInspector.tsx` – right-side config panel with per-node forms
  - `SandboxPanel.tsx` – serialize workflow and display simulation results

- **Node Components (`src/components/nodes/*`)**  
  Presentation-only components for each node type (Start, Task, Approval, Automated, End). Each includes custom styling, handles for connections, and delete functionality.

- **Form Components (`src/components/forms/*`)**  
  Controlled forms for editing each node type. All form fields are strongly typed and update the node data via WorkflowContext.

## 🚀 How to Run

### Prerequisites

- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher

### Installation

1. **Navigate to project directory**
```bash
cd hr-workflow-designer
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or another port if unavailable).

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Building for Production

```bash
npm run build
```

The optimized build will be created in the `dist/` directory.

## 📁 Project Structure Details

### Key Files

#### `src/workflow/types.ts`
Comprehensive TypeScript definitions:
- `NodeKind` – Union type of node types (start, task, approval, automated, end)
- `WorkflowNode` – ReactFlow Node with position and node-specific data
- `WorkflowEdge` – Edge connection between nodes
- `BaseNodeData`, `StartNodeData`, `TaskNodeData`, etc. – Node-specific data structures
- `SimulationResult` – Execution output with logs and status

#### `src/context/WorkflowContext.tsx`
Central state management using React Context:
- Manages workflow nodes array and edges array
- Handles node/edge changes using React Flow's change handlers
- Provides CRUD operations (addNode, updateNodeData, deleteNode, etc.)
- Uses `applyNodeChanges` and `applyEdgeChanges` for immutable updates
- Exposes via custom `useWorkflow` hook

#### `src/components/layout/WorkflowCanvas.tsx`
React Flow integration layer:
- Renders the interactive canvas with handles for connections
- Integrates custom node components
- Handles drag-and-drop for creating connections
- Manages canvas zoom, pan, and node positioning
- Syncs with WorkflowContext for state changes

#### `src/api/mockApi.ts`
Frontend-only simulation engine:
- `simulateWorkflow()` – Executes workflow from Start node
- `getAutomations()` – Returns available automation action types
- Returns realistic simulated results with execution timestamps

## 🎨 Design Decisions

### 1. **React Flow for Workflow Visualization**
- **Decision**: Use React Flow library
- **Rationale**: 
  - Industry-standard for node-based editors (vs. custom canvas)
  - Built-in support for drag-and-drop, panning, zooming
  - Handles complex node interactions seamlessly
  - Well-maintained, extensively documented
  - Saves significant development time
  - Proven in production applications

### 2. **React Context for State Management**
- **Decision**: Use React Context + custom hook pattern
- **Rationale**:
  - Sufficient for current application complexity
  - No external dependencies (no Redux/Zustand needed)
  - Minimal boilerplate, easy to understand
  - Can be upgraded to Redux/Zustand if needed at scale
  - Directly integrated with React, no extra setup

### 3. **TypeScript for Type Safety**
- **Decision**: Full TypeScript implementation across codebase
- **Rationale**:
  - Catches errors at compile-time vs. runtime
  - Improves code documentation (types serve as inline docs)
  - Better IDE autocomplete and refactoring support
  - Easier to onboard new developers
  - Reduces bugs in complex domain (workflow logic)

### 4. **Custom CSS with CSS Variables**
- **Decision**: Hand-written CSS with CSS variables instead of Tailwind classes
- **Rationale**:
  - Full control over responsive breakpoints (6 custom breakpoints)
  - CSS variables enable easy theme switching
  - Professional gradients and animations
  - Mobile-first approach ensures accessibility
  - Better control over flexbox layout stability

### 5. **Mobile-First Responsive Design**
- **Decision**: Build mobile layouts first, then scale up
- **Rationale**:
  - Ensures accessibility on all device sizes
  - Flexbox for reliable layout without grid issues
  - Critical CSS properties: `display: flex`, `min-height: 0` on flex children
  - Touch-friendly targets (44px × 44px minimum)
  - Separate media queries for phone (380px+), tablet (768px), desktop (1024px)

### 6. **Custom Node Components per Type**
- **Decision**: Separate component files for each node type
- **Rationale**:
  - Easy to customize individual node styling
  - Clear separation of concerns
  - Reusable node structure (handles, delete buttons, etc.)
  - Scalable architecture for adding new node types
  - Type-safe props using ReactFlow's NodeProps generic

### 7. **Form-Based Configuration**
- **Decision**: Dedicated form component for each node type
- **Rationale**:
  - Clear, intuitive editing interface
  - Prevents invalid node configurations
  - Easy to add validation and error messages
  - Better UX with labels, placeholders, and help text
  - Strongly typed form data for safety

### 8. **Mock API Abstraction**
- **Decision**: Implement simulation as frontend-only mock
- **Rationale**:
  - No backend required for demo/prototype
  - Simulates realistic API patterns (async, structured responses)
  - Easy to swap with real API later
  - Demonstrates understanding of API contracts

## ✅ Completed Features

### Phase 1: Core Architecture ✅
- [x] Vite + React + TypeScript project setup with Node >=20.0.0
- [x] React Flow integration with custom node rendering
- [x] WorkflowContext for global state management
- [x] TypeScript type definitions for all workflow entities
- [x] Mock API abstraction for simulation

### Phase 2: UI Components ✅
- [x] Sidebar with draggable node palette (Start, Task, Approval, Automated, End)
- [x] Workflow canvas with React Flow
- [x] Node inspector panel with property editing
- [x] Sandbox panel for workflow simulation and testing
- [x] Five distinct node types with custom styling and icons

### Phase 3: Professional Styling ✅
- [x] Modern gradient color scheme (primary: purple/blue, success: green, warning: orange, danger: red)
- [x] Professional component design with rounded corners and shadows
- [x] Smooth animations and transitions (0.3s cubic-bezier)
- [x] Hover effects and active states for all interactive elements
- [x] CSS variables for consistent theming and easy updates
- [x] Professional typography with clear hierarchy

### Phase 4: Mobile Responsiveness ✅
- [x] Desktop layout (3-column: Sidebar | Canvas | Inspector)
- [x] Tablet layout (1024px breakpoint)
- [x] Mobile portrait layout (768px: stacked with horizontal scrolling sidebar)
- [x] Small phone layout (480px: compressed inspector and sandbox)
- [x] Extra small layout (380px: minimal sidebar, condensed components)
- [x] Landscape orientation support
- [x] Touch-device optimizations (44px touch targets, 16px fonts to prevent iOS zoom)

### Phase 5: Form Management ✅
- [x] StartNodeForm with title and metadata key-value pairs
- [x] TaskNodeForm with title, description, assignee, due date, custom fields
- [x] ApprovalNodeForm with title, approver role, auto-approve threshold
- [x] AutomatedNodeForm with action selection and dynamic parameters
- [x] EndNodeForm with end message and summary option
- [x] Professional input styling across all forms
- [x] Form validation and error handling

### Phase 6: Workflow Simulation ✅
- [x] Mock API for step-by-step workflow execution
- [x] Execution logging with timestamps
- [x] Error handling and validation
- [x] JSON workflow serialization
- [x] Colored execution result display (success/error/pending)
- [x] Dark code editor theme for workflow JSON

## 🚧 Future Enhancements

### Short-term (High Priority)

1. **Database Integration**
   - Save/load workflows to backend database
   - Workflow versioning and change history
   - Workflow templates library for quick starts
   - User-specific workflow collections

2. **Advanced Validation**
   - Workflow completeness checks (all paths lead to End node)
   - Dead-end detection (nodes with no outgoing edges)
   - Circular dependency detection (infinite loops)
   - Best practices warnings and suggestions
   - Unreachable node detection

3. **Enhanced Simulation**
   - Variable tracking throughout workflow execution
   - Conditional branching logic based on node data
   - Time-based delays and scheduling
   - User input simulation and prompts
   - Error injection and edge case testing

4. **User Management**
   - User authentication (OAuth2/JWT)
   - Role-based access control (RBAC)
   - Workflow sharing and collaboration features
   - Audit logging and compliance tracking
   - User preferences and custom themes

### Medium-term (Medium Priority)

5. **Advanced Workflow Features**
   - Sub-workflows and nesting (hierarchy)
   - Parallel execution paths and fork/join nodes
   - Loop and retry logic with configurable attempts
   - Error handling nodes (try/catch patterns)
   - Webhook integration nodes for external APIs
   - Custom node creation by users

6. **Import/Export**
   - BPMN 2.0 standard format support
   - Excel/CSV template import
   - Workflow execution export and reporting
   - Analytics metrics export
   - Integration with workflow orchestration tools

7. **Analytics Dashboard**
   - Workflow execution metrics (success rate, avg duration)
   - Performance analysis and bottleneck identification
   - Historical trends and patterns
   - User engagement metrics
   - Real-time execution monitoring

8. **Real-time Collaboration**
   - WebSocket-based co-editing (multiple users simultaneously)
   - Comments and annotations on nodes
   - Change tracking and diff visualization
   - Conflict resolution strategies
   - Notification system for collaborators

### Long-term (Nice to Have)

9. **AI/ML Integration**
   - Workflow optimization suggestions
   - Intelligent node routing based on outcomes
   - Anomaly detection in execution patterns
   - Performance prediction models
   - Auto-complete and smart suggestions

10. **Mobile Application**
    - Native mobile app (React Native/Flutter)
    - Offline workflow execution capability
    - Push notifications for workflow events
    - Mobile-optimized workflow design interface
    - Synchronization when online

11. **Advanced Integrations**
    - Zapier and IFTTT integration
    - Third-party HR system connectors (Workday, SAP, etc.)
    - OAuth2 support for external services
    - Webhook management and monitoring
    - Custom connector development framework

12. **Compliance & Security**
    - Data encryption at rest and in transit
    - GDPR compliance features (data retention policies)
    - SOC 2 compliance certification
    - Fine-grained access control
    - Secure workflow execution in isolated environments

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend Framework** | React | 19.2.0 |
| **Build Tool** | Vite | 7.2.4 |
| **Language** | TypeScript | ~5.9.3 |
| **Node Library** | React Flow | 11+ |
| **Styling** | CSS3 + Variables | - |
| **State Management** | React Context | Built-in |
| **Linting** | ESLint | 9.39.1 |
| **Node.js** | Node.js | >=20.0.0 |

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "reactflow": "^11.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.2.5",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "vite": "^7.2.4",
    "typescript": "~5.9.3",
    "eslint": "^9.39.1"
  }
}
```

## 🎯 Performance Considerations

- **Vite**: Fast hot module replacement (HMR) for development
- **Tree-shaking**: Production build removes unused code
- **CSS Variables**: Efficient theme switching without full re-renders
- **React Memoization**: Custom hooks prevent unnecessary component re-renders
- **Lazy Loading**: Node inspector forms loaded conditionally per node type
- **Code Splitting**: Separate chunks for different routes/features

## 📱 Browser Support

| Browser | Minimum Version | Status |
|---------|-----------------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| IE 11 | - | ❌ Not Supported |

## 📝 Development Notes

### Adding a New Node Type

To add a new node type (e.g., "Email" node):

1. **Update `src/workflow/types.ts`**
   ```typescript
   type NodeKind = 'start' | 'task' | 'approval' | 'automated' | 'email' | 'end';
   
   export interface EmailNodeData extends BaseNodeData {
     kind: 'email';
     recipient: string;
     subject: string;
     template: string;
   }
   ```

2. **Create `src/components/nodes/EmailNode.tsx`**
   - Extend custom styling with new CSS class `.node-email`
   - Add Handle components for connections

3. **Create `src/components/forms/EmailNodeForm.tsx`**
   - Controlled form component with email-specific fields

4. **Update `src/components/layout/Sidebar.tsx`**
   - Add email node to palette

5. **Update `src/components/layout/NodeInspector.tsx`**
   - Add conditional rendering for EmailNodeForm

6. **Update `src/index.css`**
   - Add `.node-email { background: ...; }` styling

### Styling Guidelines

- **Colors**: Use CSS variables (--primary, --success, --warning, --danger)
- **Layout**: Prefer `display: flex` over grid for stability
- **Responsive**: Test on 380px, 480px, 768px, 1024px breakpoints
- **Touch Targets**: Minimum 44px × 44px for mobile
- **Fonts**: 16px minimum for inputs (prevents iOS auto-zoom)
- **Transitions**: Use 0.3s cubic-bezier(0.4, 0, 0.2, 1) for smooth effects

### Common Patterns

**Updating Node Data**
```typescript
const { updateNodeData } = useWorkflow();

const handleChange = (fieldName: string, value: any) => {
  updateNodeData(data.id, (current) => ({
    ...current,
    [fieldName]: value
  }));
};
```

**Creating Custom Handles**
```typescript
<Handle position={Position.Top} type="target" />
<Handle position={Position.Bottom} type="source" />
```

**Accessing Workflow State**
```typescript
const { nodes, edges, selectedNodeId } = useWorkflow();
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Vite automatically finds next available port
npm run dev
# Check output for actual port (e.g., :5174, :5175)
```

### Node Modules Issues
```bash
# Complete reinstall
rm -r node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check for all TypeScript errors
npx tsc --noEmit

# Fix ESLint issues
npm run lint -- --fix
```

### Mobile Layout Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Test in browser DevTools responsive design mode
- Check that all flex containers have `min-height: 0`

## 📄 License

MIT - Free for personal and commercial use.

## 🤝 Contributing

This project is a demonstration of professional HR workflow design patterns. Contributions welcome for improvements, bug fixes, and feature additions.

## 📞 Support

For architecture questions or implementation details, refer to inline code comments and TypeScript types which serve as living documentation.

---

**Last Updated**: December 6, 2025  
**Version**: 0.0.0  
**Node Requirement**: >=20.0.0  
**Status**: ✅ Production Ready
  make reasoning/debugging easy.

## Running Locally

```bash
npm install
npm run dev
