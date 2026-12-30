import { ServerSidebar } from "@pages/server/components/server-sidebar/server-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@pages/server/components/server-sidebar/component/sidebar";
import { Outlet } from "@tanstack/react-router";
import { currentServerRoute } from "./server-route";

export function ServerPage() {

  const { serverId } = currentServerRoute.useParams();
  
  return (
    <SidebarProvider>
      <ServerSidebar serverId={serverId} />

      <SidebarInset>
        <header className="sticky top-0 z-20 bg-[#1b2028] flex h-12 items-center px-4">
          <SidebarTrigger className="bg-[#adebb3] hover:bg-[#72b87a]" />
        </header>

        <main className="min-h-0 flex-1">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
