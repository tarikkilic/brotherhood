import { MobileToggle } from "@/components/mobile-toggle";

import { NavigationSidebar } from "@/components/navigation/navigation-sidebar";
import { ServerSidebar } from "@/components/server/server-sidebar";

interface ServerPageProps {
    params: Promise<{
        serverId: string;
    }>;
}

const ServerPage = async (props: ServerPageProps) => {
    const params = await props.params;

    return (
        <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
            <div className="h-12 shadow-sm flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
                <MobileToggle
                    navigation={<NavigationSidebar />}
                    server={<ServerSidebar serverId={params.serverId} />}
                />
                <p className="font-semibold px-2">Dashboard</p>
            </div>
            <div className="flex-1 flex items-center justify-center">
                <p className="text-zinc-500 underline">Select a channel to start chatting</p>
            </div>
        </div>
    );
};

export default ServerPage;
