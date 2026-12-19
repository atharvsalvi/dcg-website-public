import { createClient } from "@/lib/supabase/server";
import { User, CalendarCheck, Sparkles, Users } from "lucide-react";

type UserInfoCardProps = {
    userId: string;
    eventsCount?: number; // Made optional since we will calculate it accurately inside
};

export default async function UserInfoCard({ userId }: UserInfoCardProps) {
    const supabase = await createClient();

    const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, department")
        .eq("id", userId)
        .single();

    // 1. Fetch direct event registrations
    const { data: directRegs } = await supabase
        .from("registrations")
        .select("event_id")
        .eq("user_id", userId);

    // 2. Fetch all team IDs the user is a part of
    const { data: userMemberships } = await supabase
        .from("team_members")
        .select("team_id")
        .eq("user_id", userId);

    const teamIds = userMemberships?.map((m) => m.team_id) || [];
    const hasTeam = teamIds.length > 0;

    // 3. Fetch team details, nested members, and associated event IDs
    let teamsData: any[] = [];
    let teamEventIds: string[] = [];
    
    if (hasTeam) {
        const { data: fetchedTeams } = await supabase
            .from("teams")
            .select(`
                id,
                event_id,
                team_name,
                team_members (
                    role,
                    profiles (
                        full_name
                    )
                )
            `)
            .in("id", teamIds);
        
        teamsData = fetchedTeams || [];
        teamEventIds = teamsData.map(t => t.event_id);
    }

    // 4. Combine direct events and team events, deduplicate using Set
    const directEventIds = directRegs?.map(r => r.event_id) || [];
    const uniqueEventIds = new Set([...directEventIds, ...teamEventIds]);
    const actualEventsCount = uniqueEventIds.size;

    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

    return (
        <div className="space-y-6">
            {/* Profile Card — Avatar, Name, Department */}
            <div className="relative overflow-hidden rounded-2xl border border-[#EDCBA8]/15 bg-gradient-to-br from-[#0D0D0D] via-[#111111] to-[#0A0A0A] p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
                    {/* Avatar */}
                    <div className="relative hidden md:block">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#19493B] to-[#113126] flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-[#19493B]/30">
                            {profile?.full_name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border-2 border-[#0D0D0D] flex items-center justify-center">
                            <Sparkles className="w-3 h-3 text-emerald-500" />
                        </div>
                    </div>

                    {/* Greeting + Name + Badge (inline on mobile) */}
                    <div className="flex-1 flex flex-row items-center justify-between gap-4 w-full">
                        <div className="space-y-1">
                            <p className="hidden md:block text-sm text-[#EDCBA8]/70 font-medium tracking-wide">
                                Welcome, {greeting}!
                            </p>
                            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                                {profile?.full_name || "User"}
                            </h1>
                        </div>

                        {/* Department Badge */}
                        <div className="px-4 py-1.5 rounded-full bg-[#EDCBA8]/10 border border-[#EDCBA8]/20 flex-shrink-0">
                            <span className="text-sm font-medium text-[#EDCBA8]">
                                {profile?.department || "Not specified"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {/* Events Registered */}
                <div className="group p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#EDCBA8]/20 transition-all duration-300">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#EDCBA8]/10">
                            <CalendarCheck className="w-5 h-5 text-[#EDCBA8]" />
                        </div>
                        <div>
                            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Events Joined</p>
                            <p className="text-2xl font-bold text-white">{actualEventsCount}</p>
                        </div>
                    </div>
                </div>

                {/* Team Joined */}
                <div className="group p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#EDCBA8]/20 transition-all duration-300">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#EDCBA8]/10">
                            <Users className="w-5 h-5 text-[#EDCBA8]" />
                        </div>
                        <div>
                            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Team Made/Joined</p>
                            <p className="text-lg font-semibold text-white">
                                {hasTeam ? `Yes (${teamIds.length})` : "No"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Status */}
                <div className="group p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-emerald-500/20 transition-all duration-300 col-span-2 md:col-span-1">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#EDCBA8]/10">
                            <User className="w-5 h-5 text-[#EDCBA8]" />
                        </div>
                        <div>
                            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Status</p>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                <p className="text-lg font-semibold text-white">Active</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Teams Display */}
            {hasTeam && (
                <div className="mt-8 space-y-4">
                    <h3 className="text-lg font-bold text-white tracking-wide uppercase font-mono">Your Firm Data</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {teamsData.map((team) => (
                            <div key={team.id} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#EDCBA8]/30 transition-all duration-300">
                                <h4 className="text-[#EDCBA8] font-black text-xl mb-4 tracking-tight">{team.team_name}</h4>
                                <ul className="space-y-2">
                                    {team.team_members.map((member: any, idx: number) => (
                                        <li key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-black/40 border border-white/[0.02]">
                                            <span className="text-sm font-medium text-zinc-300">
                                                {member.profiles?.full_name || "Unknown"}
                                            </span>
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#EDCBA8] bg-[#EDCBA8]/10 px-2 py-1 rounded-md">
                                                {member.role.replace('_', ' ')}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}