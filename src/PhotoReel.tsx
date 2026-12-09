import React from "react";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import {
  AbsoluteFill,
  Img,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
  CalculateMetadataFunction,
} from "remotion";
import { TransitionSeries, linearTiming, TransitionPresentation } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont } from "@remotion/fonts";

const fontFamily = "Montserrat";
loadFont({
  family: fontFamily,
  url: staticFile("fonts/Montserrat.woff2"),
  weight: "100 900",
});

const sceneSchema = z.object({
  kind: z.enum(["hook", "point", "cta"]),
  // Use *word* to highlight a word in the accent color.
  title: z.string(),
  kicker: z.string().optional(),
  body: z.string().optional(),
  image: z.string().optional(),
  // Optional animated comparison bars (used when there is no image).
  stats: z
    .array(z.object({ label: z.string(), value: z.number(), display: z.string(), highlight: z.boolean().optional() }))
    .optional(),
  statsTitle: z.string().optional(),
  seconds: z.number().min(1).max(10),
});

export const photoReelSchema = z.object({
  scenes: z.array(sceneSchema).min(2),
  url: z.string(),
  bgColor: zColor(),
  accentColor: zColor(),
  textColor: zColor(),
  music: z.string().optional(),
  musicStartSeconds: z.number().optional(),
});

type Props = z.infer<typeof photoReelSchema>;
type Scene = z.infer<typeof sceneSchema>;

const FPS = 30;
const TRANSITION = 12;
const SAFE = { top: 170, bottom: 320, side: 80 };

export const calcPhotoReel: CalculateMetadataFunction<Props> = ({ props }) => {
  const total = props.scenes.reduce((a, s) => a + Math.round(s.seconds * FPS), 0);
  return { durationInFrames: total - TRANSITION * (props.scenes.length - 1) };
};

// ---------- pieces ----------

const Words: React.FC<{
  text: string;
  size: number;
  accent: string;
  delay?: number;
  weight?: number;
  align?: "left" | "center";
}> = ({ text, size, accent, delay = 0, weight = 900, align = "left" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.08,
        letterSpacing: -1,
        textAlign: align,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: size * 0.25,
      }}
    >
      {words.map((w, i) => {
        const hl = w.startsWith("*") && w.replace(/[.,!?:]$/, "").endsWith("*");
        const clean = w.replace(/\*/g, "");
        const s = spring({
          frame: frame - delay - i * 3,
          fps,
          config: { damping: 14, stiffness: 160 },
        });
        const bar = interpolate(frame - delay - i * 3, [8, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              position: "relative",
              opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
              transform: `translateY(${interpolate(s, [0, 1], [size * 0.6, 0])}px) scale(${interpolate(s, [0, 1], [0.85, 1])})`,
              color: hl ? accent : undefined,
            }}
          >
            {clean}
            {hl ? (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: size * 0.02,
                  height: size * 0.12,
                  width: `${bar * 100}%`,
                  background: accent,
                  opacity: 0.35,
                  borderRadius: 4,
                }}
              />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};

const Backdrop: React.FC<{ image?: string; bg: string; accent: string }> = ({
  image,
  bg,
  accent,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 300], [1.25, 1.45]);
  const glow = Math.sin(frame / 25) * 40;
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      {image ? (
        <Img
          src={staticFile(image)}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
            filter: "blur(38px) saturate(1.2)",
            opacity: 0.45,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          left: -300 + glow,
          top: 900 - glow,
          background: `radial-gradient(circle, ${accent}55 0%, transparent 65%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${bg}EE 0%, ${bg}99 45%, ${bg}F2 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const Card: React.FC<{ image: string; width: number; delay?: number; tilt?: number }> = ({
  image,
  width,
  delay = 0,
  tilt = -12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90 } });
  const float = Math.sin((frame - delay) / 18) * 10;
  return (
    <div style={{ perspective: 1600 }}>
      <Img
        src={staticFile(image)}
        style={{
          width,
          borderRadius: 18,
          boxShadow: "0 40px 90px rgba(0,0,0,.55), 0 0 0 2px rgba(255,255,255,.08)",
          opacity: s,
          transform: `translateY(${interpolate(s, [0, 1], [300, 0]) + float}px) rotateY(${interpolate(s, [0, 1], [tilt * 3, tilt])}deg) rotateX(4deg)`,
        }}
      />
    </div>
  );
};

const Pill: React.FC<{ text: string; accent: string; bg: string; delay?: number }> = ({
  text,
  accent,
  bg,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  return (
    <div
      style={{
        display: "inline-block",
        padding: "18px 40px",
        borderRadius: 999,
        background: accent,
        color: bg,
        fontSize: 46,
        fontWeight: 900,
        transform: `scale(${s})`,
        boxShadow: `0 0 ${30 + Math.sin(frame / 8) * 15}px ${accent}88`,
      }}
    >
      {text}
    </div>
  );
};

const Bars: React.FC<{
  stats: NonNullable<Scene["stats"]>;
  title?: string;
  accent: string;
}> = ({ stats, title, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...stats.map((x) => x.value));
  return (
    <div
      style={{
        width: "100%",
        background: "rgba(255,255,255,.07)",
        border: "2px solid rgba(255,255,255,.1)",
        borderRadius: 28,
        padding: 44,
      }}
    >
      {title ? (
        <div style={{ fontSize: 34, fontWeight: 800, opacity: 0.7, marginBottom: 30 }}>{title}</div>
      ) : null}
      {stats.map((st, i) => {
        const s = spring({ frame: frame - 10 - i * 8, fps, config: { damping: 200 } });
        return (
          <div key={i} style={{ marginBottom: i === stats.length - 1 ? 0 : 34 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 800, marginBottom: 12 }}>
              <span>{st.label}</span>
              <span style={{ color: st.highlight ? accent : undefined, opacity: s }}>{st.display}</span>
            </div>
            <div style={{ height: 40, borderRadius: 20, background: "rgba(255,255,255,.1)" }}>
              <div
                style={{
                  height: "100%",
                  borderRadius: 20,
                  width: `${(st.value / max) * 100 * s}%`,
                  background: st.highlight ? accent : "rgba(255,255,255,.55)",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- scenes ----------

const SceneView: React.FC<{ scene: Scene; p: Props; index: number; count: number }> = ({
  scene,
  p,
  index,
  count,
}) => {
  const frame = useCurrentFrame();
  const kickerIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  const kicker = scene.kicker ? (
    <div
      style={{
        fontSize: 34,
        fontWeight: 800,
        letterSpacing: 4,
        textTransform: "uppercase",
        color: p.accentColor,
        opacity: kickerIn,
        transform: `translateX(${(1 - kickerIn) * -40}px)`,
        marginBottom: 24,
      }}
    >
      {scene.kicker}
    </div>
  ) : null;

  const counter =
    scene.kind === "point" ? (
      <div
        style={{
          position: "absolute",
          top: SAFE.top - 20,
          right: SAFE.side,
          fontSize: 30,
          fontWeight: 800,
          opacity: 0.6,
        }}
      >
        {index}/{count - 2}
      </div>
    ) : null;

  if (scene.kind === "hook") {
    return (
      <AbsoluteFill>
        <Backdrop image={scene.image} bg={p.bgColor} accent={p.accentColor} />
        <AbsoluteFill style={{ padding: `${SAFE.top + 60}px ${SAFE.side}px 0` }}>
          {kicker}
          <Words text={scene.title} size={scene.title.length > 46 ? 96 : 118} accent={p.accentColor} />
          {scene.body ? (
            <div style={{ marginTop: 36, fontSize: 46, fontWeight: 600, opacity: 0.85 }}>
              <Words text={scene.body} size={46} weight={600} accent={p.accentColor} delay={18} />
            </div>
          ) : null}
        </AbsoluteFill>
        {scene.image ? (
          <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 120 }}>
            <Card image={scene.image} width={560} delay={8} tilt={-14} />
          </AbsoluteFill>
        ) : null}
      </AbsoluteFill>
    );
  }

  if (scene.kind === "cta") {
    return (
      <AbsoluteFill>
        <Backdrop image={scene.image} bg={p.bgColor} accent={p.accentColor} />
        <AbsoluteFill
          style={{
            padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom - 80}px`,
            alignItems: "center",
            justifyContent: "center",
            gap: 46,
            textAlign: "center",
          }}
        >
          {scene.image ? <Card image={scene.image} width={500} tilt={0} /> : null}
          <Words text={scene.title} size={62} accent={p.accentColor} align="center" delay={10} />
          <Pill text={p.url} accent={p.accentColor} bg={p.bgColor} delay={24} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <Backdrop image={scene.image} bg={p.bgColor} accent={p.accentColor} />
      {counter}
      <AbsoluteFill style={{ padding: `${SAFE.top + 40}px ${SAFE.side}px 0` }}>
        {kicker}
        <Words text={scene.title} size={84} accent={p.accentColor} />
        {scene.body ? (
          <div style={{ marginTop: 28, opacity: 0.88 }}>
            <Words text={scene.body} size={44} weight={600} accent={p.accentColor} delay={14} />
          </div>
        ) : null}
      </AbsoluteFill>
      {scene.image ? (
        <AbsoluteFill
          style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom - 40 }}
        >
          <Card image={scene.image} width={620} delay={6} tilt={index % 2 ? -10 : 10} />
        </AbsoluteFill>
      ) : null}
      {scene.stats ? (
        <AbsoluteFill
          style={{ justifyContent: "flex-end", padding: `0 ${SAFE.side}px ${SAFE.bottom + 20}px` }}
        >
          <Bars stats={scene.stats} title={scene.statsTitle} accent={p.accentColor} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const transitions: Array<() => TransitionPresentation<any>> = [
  () => slide({ direction: "from-right" }),
  () => wipe({ direction: "from-bottom-left" }),
  () => fade(),
  () => slide({ direction: "from-bottom" }),
];

const Progress: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 110,
        left: SAFE.side,
        right: SAFE.side,
        height: 8,
        borderRadius: 4,
        background: "rgba(255,255,255,.15)",
      }}
    >
      <div
        style={{
          width: `${(frame / (durationInFrames - 1)) * 100}%`,
          height: "100%",
          borderRadius: 4,
          background: accent,
        }}
      />
    </div>
  );
};

const Music: React.FC<{ src: string; startSeconds: number }> = ({ src, startSeconds }) => {
  const { durationInFrames, fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile(src)}
      startFrom={Math.round(startSeconds * fps)}
      volume={(f) =>
        interpolate(f, [0, 15, durationInFrames - 30, durationInFrames - 1], [0, 0.55, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

export const PhotoReel: React.FC<Props> = (p) => {
  return (
    <AbsoluteFill style={{ fontFamily, color: p.textColor, background: p.bgColor }}>
      {p.music ? <Music src={p.music} startSeconds={p.musicStartSeconds ?? 0} /> : null}
      <TransitionSeries>
        {p.scenes.map((scene, i) => (
          <React.Fragment key={i}>
            {i > 0 ? (
              <TransitionSeries.Transition
                presentation={transitions[(i - 1) % transitions.length]()}
                timing={linearTiming({ durationInFrames: TRANSITION })}
              />
            ) : null}
            <TransitionSeries.Sequence durationInFrames={Math.round(scene.seconds * FPS)}>
              <SceneView scene={scene} p={p} index={i} count={p.scenes.length} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
      </TransitionSeries>
      <Progress accent={p.accentColor} />
    </AbsoluteFill>
  );
};
