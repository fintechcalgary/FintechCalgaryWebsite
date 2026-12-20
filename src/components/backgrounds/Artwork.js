"use client";

import { usePathname } from "next/navigation";
import { landing, pageKey, pageScenes } from "./scenes";

function Artwork({ scene, section }) {
  const { light, shape, detail, strength } = scene;
  return (
    <div
      aria-hidden="true"
      className="scene-art"
      data-section={section}
      data-light={light}
      data-shape={shape}
      data-detail={detail}
      style={{ opacity: strength / 100 }}
    />
  );
}

export function LandingArtwork({ section }) {
  if (!landing[section]) return null;
  return <Artwork section={section} scene={landing[section]} />;
}

export function PageArtwork() {
  const key = pageKey(usePathname());
  const scenes = pageScenes(key);
  if (!scenes.length) return null;
  return (
    <div aria-hidden="true" className="page-art">
      {scenes.map((scene, index) => (
        <Artwork key={index} scene={scene} />
      ))}
    </div>
  );
}