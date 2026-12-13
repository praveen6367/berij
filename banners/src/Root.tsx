import React from "react";
import { Composition } from "remotion";
import { DURATION, FPS } from "./brand";
import { Ridge } from "./scenes/Ridge";
import { Studio } from "./scenes/Studio";
import { Duo } from "./scenes/Duo";
import { Guilloche } from "./scenes/Guilloche";

const SCENES = [
  { id: "market", component: Ridge },
  { id: "courses", component: Studio },
  { id: "mentorship", component: Duo },
  { id: "shield", component: Guilloche },
] as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {SCENES.map((s) => (
        <React.Fragment key={s.id}>
          <Composition
            id={`${s.id}-desktop`}
            component={s.component}
            durationInFrames={DURATION}
            fps={FPS}
            width={1920}
            height={1080}
            defaultProps={{ layout: "desktop" as const }}
          />
          <Composition
            id={`${s.id}-mobile`}
            component={s.component}
            durationInFrames={DURATION}
            fps={FPS}
            width={1080}
            height={1920}
            defaultProps={{ layout: "mobile" as const }}
          />
        </React.Fragment>
      ))}
    </>
  );
};
