"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import SceneFallback from "./SceneFallback";

const DigitalScene = dynamic(() => import("./DigitalScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function SceneLoader() {
  const [activated, setActivated] = useState(false);
  const toggleCore = () => setActivated((value) => !value);

  return (
    <div className="scene-wrap" role="group" aria-label="Interactive 3D digital identity scene">
      <SceneFallback />
      <div className="scene-canvas-layer">
        <DigitalScene activated={activated} onActivate={toggleCore} />
      </div>
      <button
        type="button"
        className="scene-accessible-control"
        aria-pressed={activated}
        onClick={toggleCore}
      >
        {activated ? "Deactivate the 3D identity core" : "Activate the 3D identity core"}
      </button>
      <button
        type="button"
        className="scene-label scene-toggle"
        aria-pressed={activated}
        onClick={toggleCore}
      >
        {activated ? "3D CORE ACTIVE · TAP TO RESET" : "INTERACTIVE 3D IDENTITY · TAP TO ACTIVATE"}
      </button>
    </div>
  );
}