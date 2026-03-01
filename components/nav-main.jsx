'use client';

import { ChevronRight } from 'lucide-react';

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';

import { useDraggable } from '@neodrag/react';
import { useReactFlow } from '@xyflow/react';
import { useCallback, useRef, useState } from 'react';
import { cn } from '../lib/utils.js';

let id = 0;
const getId = () => `dndnode_${id++}`;

function DraggableNode({ className, children, nodeType, onDrop }) {
    const draggableRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useDraggable(draggableRef, {
        position: position,
        onDrag: ({ offsetX, offsetY }) => {
            // Calculate position relative to the viewport
            setPosition({
                x: offsetX,
                y: offsetY,
            });
        },
        onDragEnd: ({ event }) => {
            setPosition({ x: 0, y: 0 });
            onDrop(nodeType, {
                x: event.clientX,
                y: event.clientY,
            });
        },
    });

    return (
        <div className={cn('dndnode', className)} ref={draggableRef}>
            {children}
        </div>
    );
}

export function NavMain({ items }) {
    const { setNodes, screenToFlowPosition } = useReactFlow();

    const handleNodeDrop = useCallback(
        (nodeType, screenPosition) => {
            const flow = document.querySelector('.react-flow');
            const flowRect = flow?.getBoundingClientRect();
            const isInFlow =
                flowRect &&
                screenPosition.x >= flowRect.left &&
                screenPosition.x <= flowRect.right &&
                screenPosition.y >= flowRect.top &&
                screenPosition.y <= flowRect.bottom;

            // Create a new node and add it to the flow
            if (isInFlow) {
                const position = screenToFlowPosition(screenPosition);

                const newNode = {
                    id: getId(),
                    type: nodeType,
                    position,
                    data: { label: `${nodeType} node` },
                };

                setNodes((nds) => nds.concat(newNode));
            }
        },
        [setNodes, screenToFlowPosition],
    );

    return (
        <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => (
                    <Collapsible
                        key={item.title}
                        asChild
                        defaultOpen={item.isActive}
                        className="group/collapsible"
                    >
                        <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                                <SidebarMenuButton tooltip={item.title}>
                                    {item.icon && <item.icon />}
                                    <span>{item.title}</span>
                                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <SidebarMenuSub>
                                    {item.items?.map((subItem) => (
                                        <SidebarMenuSubItem key={subItem.title}>
                                            <DraggableNode
                                                className="input"
                                                nodeType="input"
                                                onDrop={handleNodeDrop}
                                            >
                                                <SidebarMenuSubButton asChild>
                                                    <a href={subItem.url}>
                                                        <span>
                                                            {subItem.title}
                                                        </span>
                                                    </a>
                                                </SidebarMenuSubButton>
                                            </DraggableNode>
                                        </SidebarMenuSubItem>
                                    ))}
                                </SidebarMenuSub>
                            </CollapsibleContent>
                        </SidebarMenuItem>
                    </Collapsible>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
