"use client";

import dynamic from "next/dynamic";
import SceneFallback from "./SceneFallback";

const DigitalScene = dynamic(() => import("./DigitalScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function SceneLoader() {
  return (
    <div
      className="scene-wrap"
      role="img"
      aria-label="Interactive digital identity scene. Move or drag to explore the orbiting core, and tap the central object to activate it."
    >
      <SceneFallback />
      <div className="scene-canvas-layer">
        <DigitalScene />
      </div>
      <div className="scene-label">DRAG TO EXPLORE · TAP THE CORE TO ACTIVATE</div>
    </div>
  );
}
