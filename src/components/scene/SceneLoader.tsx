"use client";

import dynamic from "next/dynamic";
import SceneFallback from "./SceneFallback";

const DigitalScene = dynamic(() => import("./DigitalScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function SceneLoader() {
  return (
    <div className="scene-wrap">
      <SceneFallback />
      <div style={{ position: "absolute", inset: 0 }}>
        <DigitalScene />
      </div>
      <div className="scene-label">A digital universe in motion</div>
    </div>
  );
}