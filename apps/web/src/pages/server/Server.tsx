import { ServerSidebar } from "@pages/server/components/server-sidebar/server-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@pages/server/components/server-sidebar/component/sidebar";
import { Outlet } from "@tanstack/react-router";

export function ServerPage() {
  return (
    <SidebarProvider>
      <ServerSidebar />

      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>

        <main className="min-h-0 flex-1">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
