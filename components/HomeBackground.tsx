"use client";

import Hyperspeed from "./ui/Hyperspeed";
import { hyperspeedPresets } from "./ui/HyperSpeedPresets";

export default function HomeBackground() {
  return <Hyperspeed effectOptions={hyperspeedPresets.dcg} />;
}
