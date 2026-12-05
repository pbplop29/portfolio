"use client";

import Finish from "./Finish";
import Frame from "./Frame";
import Hero from "./Hero";
import MapBg from "./MapBg";
import Timeline from "./Timeline";

export default function Journey() {
  return (
    <main>
      <MapBg />
      <Frame />
      <div className="relative z-10">
        <Hero />
        <Timeline />
        <Finish />
      </div>
    </main>
  );
}
