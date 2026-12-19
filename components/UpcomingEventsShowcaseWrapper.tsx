"use client";

import dynamic from "next/dynamic";
import Loader from "@/components/Loader";

type Event = {
  id: string;
  name: string;
  college_name: string;
  round0_end_datetime: string;
  round3_end_datetime: string;
};

// Dynamically import the showcase with SSR disabled
const UpcomingEventsShowcase = dynamic(
  () => import("@/components/UpcomingEventsShowcase"),
  { 
    ssr: false, 
    loading: () => (
      <div className="w-full min-h-[55vh] flex items-center justify-center bg-[#000000]">
        <Loader />
      </div>
    )
  }
);

export default function UpcomingEventsShowcaseWrapper({ events }: { events: Event[] }) {
  return <UpcomingEventsShowcase events={events} />;
}