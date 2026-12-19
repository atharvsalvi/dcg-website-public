import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import UserInfoCard from "./UserInfoCard";
import StatsCards from "./StatsCards";
import UpcomingEvents from "@/components/UpcomingEvents";
import RegisteredEvents from "@/components/RegisteredEvents";
import { Suspense } from "react";

export default async function UserDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { count } = await supabase
    .from("registrations")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  return (
    <div className="space-y-8 mt-6">

      {/* Hero Profile Banner — Name & Department at the top */}
      <UserInfoCard userId={user.id} eventsCount={count ?? 0} />

      {/* Registered Events Section */}
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-zinc-900/50 animate-pulse" />
          ))}
        </div>
      }>
        <RegisteredEvents userId={user.id} />
      </Suspense>

      {/* Upcoming Events Section */}
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-zinc-900/50 animate-pulse" />
          ))}
        </div>
      }>
        <UpcomingEvents userId={user.id} variant="dashboard" />
      </Suspense>

    </div>
  );
}
