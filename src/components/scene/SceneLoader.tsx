"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import SceneFallback from "./SceneFallback";

const DigitalScene = dynamic(() => import("./DigitalScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

export default function SceneLoader() {
  const [activated, setActivated] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggleCore = () => setActivated((value) => !value);

  return (
    <div ref={sceneRef} className="scene-wrap" role="group" aria-label="Interactive 3D digital identity scene" aria-describedby="scene-instructions">
      <SceneFallback />
      <div className="scene-canvas-layer">
        <DigitalScene activated={activated} onActivate={toggleCore} isVisible={isVisible} />
      </div>
      <button
        type="button"
        className="scene-accessible-control"
        aria-pressed={activated}
        onClick={toggleCore}
      >
        {activated ? "Deactivate the 3D identity core" : "Activate the 3D identity core"}
      </button>
      <p className="scene-label" id="scene-instructions">An interactive symbol of building, learning and teaching. Move the pointer or activate the core.</p>
      <p className="scene-status" role="status" aria-live="polite">{activated ? "Core active — explore the work and journey below." : "A connected journey across software, intelligent technology and education."}</p>
    </div>
  );
}
