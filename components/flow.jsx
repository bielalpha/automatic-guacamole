'use client';

import { useCallback, useState } from 'react';
import {
    Background,
    Connection,
    Controls,
    ReactFlow,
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

let id = 0;
const getId = () => `dndnode_${id++}`;

function DnDFlow() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const [reactFlowInstance, setReactFlowInstance] = useState(null);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            const reactFlowBounds = event.currentTarget.getBoundingClientRect();
            const data = event.dataTransfer.getData('application/reactflow');

            if (typeof data === 'undefined' || !data) {
                return;
            }

            const { nodeType, label } = JSON.parse(data);

            // compute position in screen coords
            const dropPos = { x: event.clientX - reactFlowBounds.left, y: event.clientY - reactFlowBounds.top };

            // if we have a reactFlow instance with a project method, use it
            // otherwise fallback to reading the viewport transform from the DOM
            let position;
            if (reactFlowInstance && typeof reactFlowInstance.project === 'function') {
                position = reactFlowInstance.project(dropPos);
            } else {
                const viewport = event.currentTarget.querySelector('.react-flow__viewport');
                let scale = 1;
                let tx = 0;
                let ty = 0;

                if (viewport) {
                    const transform = window.getComputedStyle(viewport).transform;
                    if (transform && transform !== 'none') {
                        const m = transform.match(/matrix\(([-0-9., ]+)\)/);
                        if (m) {
                            const vals = m[1].split(',').map((s) => parseFloat(s.trim()));
                            // matrix(a, b, c, d, e, f) -> a is scale, e is tx, f is ty
                            scale = vals[0] || 1;
                            tx = vals[4] || 0;
                            ty = vals[5] || 0;
                        } else {
                            const m3 = transform.match(/matrix3d\(([-0-9., ]+)\)/);
                            if (m3) {
                                const vals = m3[1].split(',').map((s) => parseFloat(s.trim()));
                                scale = vals[0] || 1;
                                tx = vals[12] || 0;
                                ty = vals[13] || 0;
                            }
                        }
                    }
                }

                position = {
                    x: (dropPos.x - tx) / scale,
                    y: (dropPos.y - ty) / scale,
                };
            }

            const newNode = {
                id: getId(),
                type: nodeType,
                position,
                data: { label: label || `${nodeType} node` },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [setNodes, reactFlowInstance],
    );

    return (
        <div className="dndflow flex flex-col h-full" style={{ width: '100%', height: '100%' }}>
            {/* container is flex so wrapper can grow */}
            <div
                className="reactflow-wrapper flex-1"
                style={{ width: '100%', height: '100%' }}
                onDragOver={onDragOver}
                onDrop={onDrop}
            >
                <ReactFlow
                    onInit={setReactFlowInstance}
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

// `Flow` now simply renders the DnDFlow component; the provider
// is applied at a higher level (e.g. in app/page.jsx).
const Flow = DnDFlow;

export default Flow;
