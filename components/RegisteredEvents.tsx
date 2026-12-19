import DashboardEvents from "@/components/DashboardEvents";
import { createClient } from "@/lib/supabase/server";

interface RegisteredEventsProps {
    userId: string;
}

export default async function RegisteredEvents({ userId }: RegisteredEventsProps) {
    const supabase = await createClient();

    // 1. Fetch direct individual/team-leader registrations
    const { data: directRegs, error: directError } = await supabase
        .from("registrations")
        .select("event_id")
        .eq("user_id", userId);

    if (directError) {
        console.error("Supabase Error fetching direct registrations:", directError);
    }

    // 2. Fetch team memberships (in case they joined a team post-creation)
    const { data: teamMemberships, error: teamError } = await supabase
        .from("team_members")
        .select("team_id")
        .eq("user_id", userId);

    if (teamError) {
        console.error("Supabase Error fetching team memberships:", teamError);
    }

    const teamIds = teamMemberships?.map(tm => tm.team_id) || [];

    // 3. Fetch event IDs from the teams the user is in
    let teamEventIds: string[] = [];
    if (teamIds.length > 0) {
        const { data: teams, error: teamsError } = await supabase
            .from("teams")
            .select("event_id")
            .in("id", teamIds);
        
        if (teamsError) {
            console.error("Supabase Error fetching teams:", teamsError);
        }
        teamEventIds = teams?.map(t => t.event_id) || [];
    }

    // 4. Combine and deduplicate event IDs
    const directEventIds = directRegs?.map(r => r.event_id) || [];
    const allEventIds = Array.from(new Set([...directEventIds, ...teamEventIds]));

    // Check if there are no registered events
    if (allEventIds.length === 0) {
        return (
            <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Registered Events</h2>
                <div className="mt-2 w-20 h-0.5 rounded-full bg-gradient-to-r from-[#EDCBA8] to-[#EDCBA8]" />
                <div className="p-8 rounded-2xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm text-center">
                    <p className="text-zinc-400 text-sm">You haven't registered for any events yet.</p>
                </div>
            </div>
        );
    }

    // 5. Fetch the actual event details
    const { data: registeredEvents, error: eventsError } = await supabase
        .from("events")
        .select(`
            id,
            name,
            college_name,
            round0_end_datetime,
            round3_end_datetime
        `)
        .in("id", allEventIds);

    if (eventsError) {
        console.error("Supabase Error fetching events details:", eventsError);
        return null;
    }

    return (
        <div className="w-full">
            <DashboardEvents events={registeredEvents || []} title="Registered Events" />
        </div>
    );
}