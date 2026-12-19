import { createClient } from "@/lib/supabase/server";
import EventDetails from "@/components/EventDetails";
import Seminar from "@/components/Seminar";

export default async function EventLoader({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  const supabase = await createClient();

  let queryId = eventId;
  const isNexus = eventId.toLowerCase() === 'nexus' || eventId === '72f6b954-f185-4277-a560-c2bf2800e3b0';
  const isSpecter = eventId.toLowerCase() === 'specter';
  const isSeminar = eventId.toLowerCase() === 'seminar';

  if (isNexus) {
    queryId = '72f6b954-f185-4277-a560-c2bf2800e3b0';
  }

  // 1. Fetch Event
  let { data: event, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", queryId)
    .single();

  // If not found in DB, provide mock data for specter and seminar
  if (error || !event) {
    if (isSpecter) {
      event = {
        id: "specter",
        name: "Specter",
        mode: "Offline",
        participation_type: "Team",
        registration_fee: 0,
        college_name: "DJ Sanghvi",
        round0_end_datetime: new Date().toISOString(),
        round3_end_datetime: new Date(Date.now() + 86400000 * 35).toISOString(),
        current_round: "Registration",
        description: "Specter details coming soon...",
      };
      error = null;
    } else if (isSeminar) {
      event = {
        id: "seminar",
        name: "ZS Seminar",
        mode: "Offline",
        participation_type: "Individual",
        registration_fee: 0,
        college_name: "DJ Sanghvi",
        round0_end_datetime: new Date().toISOString(),
        round3_end_datetime: new Date(Date.now() + 86400000 * 35).toISOString(),
        current_round: "Registration",
        description: "AI and Its Influence in Consulting — Session Brief. This session focuses on how Artificial Intelligence is transforming consulting, particularly in data-driven roles, and what students need to know to stay relevant in the industry.",
      };
      error = null;
    } else {
      return (
        <div className="flex items-center justify-center min-h-screen bg-black text-white">
          <p>Event not found</p>
        </div>
      );
    }
  }

  // ------------------------------
  // DATE OVERRIDES REMOVED
  // ------------------------------

  // --- TESTING: FORCE ROUND 2 ---
  // event.current_round = 'Round 2';
  // ------------------------------

  // 2. Fetch User & Profile (MOVED TO CLIENT)
  // We no longer fetch user/registration on the server to prevent blocking navigation.
  const user = null;
  const profile = null;
  const isRegistered = false;
  const registration = null;

  /*
  // OLD SERVER-SIDE LOGIC REMOVED
  const { data: { user } } = await supabase.auth.getUser();
  ...
  */

  return (
    <EventDetails
      event={event}
      user={user}
      profile={profile}
      isRegistered={isRegistered}
      registration={registration}
      teamCode={(profile as any)?.team_code}
    />
  );
}
