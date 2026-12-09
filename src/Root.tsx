import "./index.css";
import { PhotoReel, photoReelSchema, calcPhotoReel } from "./PhotoReel";
import photoReelDefaults from "../content/drafts/2026-12-09_tiktok_snowball-vs-avalanche.json";
import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import {
  BookTipReel,
  bookTipReelSchema,
  reelDuration,
} from "./BookTipReel";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PhotoReel"
        component={PhotoReel}
        schema={photoReelSchema}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={600}
        calculateMetadata={calcPhotoReel}
        defaultProps={photoReelDefaults as never}
      />
      <Composition
        id="BookTipReel"
        component={BookTipReel}
        schema={bookTipReelSchema}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={reelDuration(3)}
        calculateMetadata={({ props }) => ({
          durationInFrames: reelDuration(props.tips.length),
        })}
        defaultProps={{
          hook: "3 money habits that pay off your debt faster",
          tips: [
            "List every debt from smallest to largest",
            "Pay the minimum on all but the smallest",
            "Roll each paid-off payment into the next one",
          ],
          cta: "The full step-by-step plan is in the book",
          url: "lfthq.com",
          bgColor: "#0F2A3D",
          accentColor: "#F2B544",
          textColor: "#FFFFFF",
        }}
      />
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
