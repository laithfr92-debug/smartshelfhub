import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const bookTipReelSchema = z.object({
  hook: z.string(),
  tips: z.array(z.string()),
  cta: z.string(),
  url: z.string(),
  coverImage: z.string().optional(),
  bgColor: zColor(),
  accentColor: zColor(),
  textColor: zColor(),
});

type Props = z.infer<typeof bookTipReelSchema>;

export const HOOK_FRAMES = 75;
export const TIP_FRAMES = 90;
export const CTA_FRAMES = 105;

export const reelDuration = (tipCount: number) =>
  HOOK_FRAMES + tipCount * TIP_FRAMES + CTA_FRAMES;

const SAFE = { top: 150, bottom: 300, side: 80 };

const Pop: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
      justifyContent: "center",
      fontFamily: "Helvetica, Arial, sans-serif",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const BookTipReel: React.FC<Props> = ({
  hook,
  tips,
  cta,
  url,
  coverImage,
  bgColor,
  accentColor,
  textColor,
}) => {
  const ctaStart = HOOK_FRAMES + tips.length * TIP_FRAMES;
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / (durationInFrames - 1);
  const drift = Math.sin(frame / 40) * 60;
  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, color: textColor }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: accentColor,
          opacity: 0.08,
          right: -350 + drift,
          top: 220 - drift,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 110,
          left: 80,
          right: 80,
          height: 10,
          borderRadius: 5,
          background: "rgba(255,255,255,.18)",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            borderRadius: 5,
            background: accentColor,
          }}
        />
      </div>
      {/* Hook: visible from frame 0 */}
      <Sequence durationInFrames={HOOK_FRAMES}>
        <Frame>
          <div style={{ fontSize: 100, fontWeight: 900, lineHeight: 1.08 }}>
            {hook}
          </div>
          <div
            style={{
              marginTop: 40,
              height: 12,
              width: 220,
              background: accentColor,
              borderRadius: 6,
            }}
          />
        </Frame>
      </Sequence>

      {tips.map((tip, i) => (
        <Sequence
          key={i}
          from={HOOK_FRAMES + i * TIP_FRAMES}
          durationInFrames={TIP_FRAMES}
        >
          <Frame>
            <Pop>
              <div style={{ fontSize: 140, fontWeight: 900, color: accentColor }}>
                {i + 1}
              </div>
            </Pop>
            <Pop delay={6}>
              <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.2 }}>
                {tip}
              </div>
            </Pop>
          </Frame>
        </Sequence>
      ))}

      <Sequence from={ctaStart} durationInFrames={CTA_FRAMES}>
        <Frame>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 40 }}>
            {coverImage ? (
              <Pop>
                <Img
                  src={staticFile(coverImage)}
                  style={{ height: 700, borderRadius: 12, boxShadow: "0 20px 60px rgba(0,0,0,.35)" }}
                />
              </Pop>
            ) : null}
            <Pop delay={8}>
              <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.2 }}>{cta}</div>
            </Pop>
            <Pop delay={14}>
              <div style={{ fontSize: 48, fontWeight: 700, color: accentColor }}>{url}</div>
            </Pop>
          </div>
        </Frame>
      </Sequence>
    </AbsoluteFill>
  );
};
