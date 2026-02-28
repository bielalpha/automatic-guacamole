'use client';

import { useCallback } from 'react';
import {
    Background,
    Connection,
    Controls,
    ReactFlow,
    ReactFlowProvider,
    addEdge,
    useEdgesState,
    useNodesState,
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

/* import { Sidebar } from './Sidebar'; */

const initialNodes = [
    {
        id: '1',
        type: 'input',
        data: { label: 'input node' },
        position: { x: 250, y: 5 },
    },
];

function DnDFlow() {
    const [nodes, _, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    return (
        <div className="dndflow flex flex-col h-full" style={{ width: '100%', height: '100%' }}>
            {/* container is flex so wrapper can grow */}
            <div className="reactflow-wrapper flex-1" style={{ width: '100%', height: '100%' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    fitView
                >
                    <Controls />
                    <Background />
                </ReactFlow>
            </div>
            {/* <Sidebar /> */}
        </div>
    );
}

const Flow = () => (
    <ReactFlowProvider>
        <DnDFlow />
    </ReactFlowProvider>
);

export default Flow;
