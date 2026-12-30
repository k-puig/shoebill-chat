// import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

// import { fetchServerChannelsQuery } from "./api/queries/fetch-server-channels";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "./component/sidebar";

type ServerSidebarProps = {
  serverId: string;
};

export function ServerSidebar({ serverId }: ServerSidebarProps) {
  // const { status, data, error } = useQuery(fetchServerChannelsQuery(serverId));

  const data = {
    deece: {
      text: ["1234", "chober deece", "honk honk"],
      voice: ["yawp yawp", "eat this dick pussy"]
    },
    cuck: {
      text: [],
      voice: ["yeep yeep", "show your tiddies here"]
    },
    chungus: {
      text: ["cuck chair time", "bungus"],
      voice: ["your mum butthole"]
    }
  };

  const sidebarContent = Object.entries(data).map(([pond, channels]) => (
    <SidebarGroup key={pond}>
      <SidebarGroupLabel className="text-2xl text-[#adebb3]">
        {pond}
      </SidebarGroupLabel>
  
      <SidebarGroupContent>
        {Object.entries(channels).map(([type, items]) => (
          <SidebarMenu key={type}>
            {items.map((channel) => (
              <SidebarMenuItem key={channel} className="text-[#adebb3]">
                <SidebarMenuButton
                  className="hover:bg-[#adebb3] hover:text-black"
                  render={
                    <Link
                      to="/swamp/$serverId/channel/$channelId"
                      params={{ serverId, channelId: channel }}
                    />
                  }
                >
                  {type === "text" ? "#" : "🔊"} {channel}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        ))}
      </SidebarGroupContent>
    </SidebarGroup>
  ));
  
  return (
    <Sidebar className="[--sidebar:#1b2028]">
      <SidebarHeader className="p-4 text-2xl font-semibold text-[#adebb3]">
        Shoebill Server
      </SidebarHeader>

      <SidebarContent>
        {sidebarContent}
      </SidebarContent>

      <SidebarRail className="after:bg-[#adebb3] hover:after:bg-[#72b87a]"/>
    </Sidebar>
  );
}
