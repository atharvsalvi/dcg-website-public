"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { GlobeDemo } from "@/components/GlobeDemo";
import Loader from "@/components/Loader";

export default function Loading() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <RouteLoading />
    </Suspense>
  );
}

function RouteLoading() {
  const pathname = usePathname();
  if (pathname === "/about") {
    return (
      <main className="min-h-screen bg-black px-6 pt-10 text-white sm:px-10 sm:pt-16">
        <GlobeDemo />
      </main>
    );
  }
  return <Loader />;
}
