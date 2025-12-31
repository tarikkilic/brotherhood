import { Channel, ChannelType, MemberRole, Member, Profile } from "@prisma/client";
import { redirect } from "next/navigation";

import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { ServerSection } from "./server-section";

interface ServerSidebarProps {
    serverId: string;
}

export const ServerSidebar = async ({ serverId }: ServerSidebarProps) => {
    const profile = await currentProfile();

    if (!profile) {
        return redirect("/");
    }

    const server = await db.server.findUnique({
        where: {
            id: serverId,
        },
        include: {
            channels: {
                orderBy: {
                    createdAt: "asc",
                },
            },
            members: {
                include: {
                    profile: true,
                },
                orderBy: {
                    role: "asc",
                },
            },
        },
    });

    if (!server) {
        return redirect("/");
    }

    const textChannels = server.channels.filter((channel: Channel) => channel.type === ChannelType.TEXT);
    const audioChannels = server.channels.filter((channel: Channel) => channel.type === ChannelType.AUDIO);
    const videoChannels = server.channels.filter((channel: Channel) => channel.type === ChannelType.VIDEO);
    const members = server.members.filter((member: Member) => member.profileId !== profile.id);

    if (!server) {
        return redirect("/");
    }

    const role = server.members.find((member: Member) => member.profileId === profile.id)?.role;

    return (
        <div className="flex flex-col h-full text-primary w-full dark:bg-[#2B2D31] bg-[#F2F3F5]">
            <div className="p-3">
                {/* TODO: Server Header */}
                <p className="font-semibold text-md">{server.name}</p>
            </div>


            <div className="flex-1 px-3">
                {!!textChannels.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="channels"
                            channelType={ChannelType.TEXT}
                            role={role}
                            label="Text Channels"
                        />
                        {textChannels.map((channel: Channel) => (
                            <div key={channel.id} className="p-2 text-sm hover:bg-zinc-700/10 dark:hover:bg-zinc-700/50 rounded-md cursor-pointer">
                                # {channel.name}
                            </div>
                        ))}
                    </div>
                )}
                {!!audioChannels.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="channels"
                            channelType={ChannelType.AUDIO}
                            role={role}
                            label="Audio Channels"
                        />
                        {/* Map audio channels */}
                        {audioChannels.map((channel: Channel) => (
                            <div key={channel.id} className="p-2 text-sm hover:bg-zinc-700/10 dark:hover:bg-zinc-700/50 rounded-md cursor-pointer">
                                # {channel.name}
                            </div>
                        ))}
                    </div>
                )}
                {!!videoChannels.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="channels"
                            channelType={ChannelType.VIDEO}
                            role={role}
                            label="Video Channels"
                        />
                        {/* Map video channels */}
                        {videoChannels.map((channel: Channel) => (
                            <div key={channel.id} className="p-2 text-sm hover:bg-zinc-700/10 dark:hover:bg-zinc-700/50 rounded-md cursor-pointer">
                                # {channel.name}
                            </div>
                        ))}
                    </div>
                )}
                {!!members.length && (
                    <div className="mb-2">
                        <ServerSection
                            sectionType="members"
                            role={role}
                            label="Members"
                            server={server}
                        />
                        {members.map((member: Member & { profile: Profile }) => (
                            <div key={member.id} className="p-2 text-sm flex items-center gap-x-2">
                                <div className="w-8 h-8 rounded-full bg-zinc-500" />
                                {member.profile.name}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
