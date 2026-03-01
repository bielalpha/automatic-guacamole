import { AppSidebar } from '@/components/app-sidebar';
import Flow from '@/components/flow';
import { ReactFlowProvider } from '@xyflow/react';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from '@/components/ui/sidebar';

export default function Page() {
    return (
        <SidebarProvider>
            <ReactFlowProvider>
                <AppSidebar />
                <SidebarInset>
                    {/*                 <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                                <div className="flex items-center gap-2 px-4"></div>
                            </header> */}
                    <div className="h-full w-full">
                        <Flow />
                    </div>
                </SidebarInset>
            </ReactFlowProvider>
        </SidebarProvider>
    );
}
