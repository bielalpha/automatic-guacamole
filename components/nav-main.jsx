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

import { useReactFlow } from '@xyflow/react';
import { useCallback } from 'react';
import { cn } from '../lib/utils.js';

let id = 0;
const getId = () => `dndnode_${id++}`;

function DraggableNode({ className, children, nodeType, label }) {
    const handleDragStart = (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType, label }));
    };

    return (
        <div
            className={cn('dndnode cursor-grab active:cursor-grabbing', className)}
            draggable
            onDragStart={handleDragStart}
        >
            {children}
        </div>
    );
}

export function NavMain({ items }) {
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
                                                label={subItem.title}
                                            >
                                                <SidebarMenuSubButton asChild>
                                                    <span>{subItem.title}</span>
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
