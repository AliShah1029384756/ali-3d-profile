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
    <div className="scene-wrap" role="group" aria-label="Interactive 3D digital identity scene" aria-describedby="scene-instructions">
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
      <p className="scene-label" id="scene-instructions">Move pointer or tap the core to activate</p>
    </div>
  );
}
