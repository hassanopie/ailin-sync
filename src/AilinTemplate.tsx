import React from "react";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import defaultTimeline from "./timeline.json";

const { fontFamily: cormorant } = loadCormorant("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: dmSans } = loadDMSans("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: inter } = loadInter("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: outfit } = loadOutfit("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export type PipConfig = {
  src: string;
  startSec: number;
  label: string;
};

export type CalloutConfig = {
  text: string;
  topPercent: number;
  leftPercent: number;
  pointRight?: boolean;
  startSec?: number;
  endSec?: number;
};

export type TextEffect = "pop" | "blur-in" | "fade-up";

export type Beat = {
  src: string;
  startSec: number;
  durationSec: number;
  zoom?: number;
  playbackRate?: number;
  colorShift?: number;
  textEffect?: TextEffect;
  splitSrc?: string;
  splitStartSec?: number;
  splitLabelA?: string;
  splitLabelB?: string;
  callout?: CalloutConfig;
  callouts?: CalloutConfig[];
  title: string;
  subtitle: string;
  textTopPercent?: number;
  pip?: PipConfig;
};

export type ThemeName = "modest-chic" | "soft-minimal" | "boutique-drop";

export type TimelineProps = {
  fps: number;
  theme: ThemeName;
  transitionFrames: number;
  beats: Beat[];
};

const THEMES: Record<
  ThemeName,
  {
    defaultTextEffect: TextEffect;
    titleFont: string;
    titleStyle: React.CSSProperties;
    subFont: string;
    subStyle: React.CSSProperties;
    calloutAccent: string;
    pipBg: string;
    pipBorder: string;
    pipLabelColor: string;
    pipLabelFont: string;
  }
> = {
  "modest-chic": {
    defaultTextEffect: "blur-in",
    titleFont: cormorant,
    titleStyle: {
      color: "#FFFDF9",
      fontSize: 62,
      fontWeight: 700,
      fontStyle: "italic",
      letterSpacing: -0.2,
      textShadow: "0 8px 30px rgba(0, 0, 0, 0.65), 0 2px 6px rgba(0, 0, 0, 0.4)",
    },
    subFont: jakarta,
    subStyle: {
      color: "#F3E5D0",
      fontSize: 34,
      fontWeight: 600,
      letterSpacing: 0.3,
      textShadow: "0 4px 20px rgba(0, 0, 0, 0.8), 0 2px 6px rgba(0, 0, 0, 0.55)",
    },
    calloutAccent: "#F3E5D0",
    pipBg: "rgba(255, 253, 249, 0.22)",
    pipBorder: "1.5px solid rgba(243, 229, 208, 0.55)",
    pipLabelColor: "#FFFDF9",
    pipLabelFont: jakarta,
  },
  "soft-minimal": {
    defaultTextEffect: "fade-up",
    titleFont: dmSans,
    titleStyle: {
      color: "#FAF8F5",
      fontSize: 58,
      fontWeight: 700,
      letterSpacing: -0.2,
      textShadow: "0 6px 24px rgba(0, 0, 0, 0.62), 0 2px 6px rgba(0, 0, 0, 0.42)",
    },
    subFont: inter,
    subStyle: {
      color: "#E7E2DA",
      fontSize: 34,
      fontWeight: 500,
      letterSpacing: 0.2,
      textShadow: "0 4px 18px rgba(0, 0, 0, 0.78), 0 2px 6px rgba(0, 0, 0, 0.52)",
    },
    calloutAccent: "#E7E2DA",
    pipBg: "rgba(250, 248, 245, 0.86)",
    pipBorder: "1.5px solid rgba(231, 226, 218, 0.9)",
    pipLabelColor: "#3D3934",
    pipLabelFont: inter,
  },
  "boutique-drop": {
    defaultTextEffect: "pop",
    titleFont: outfit,
    titleStyle: {
      color: "#D8E2DC",
      fontSize: 60,
      fontWeight: 700,
      letterSpacing: 0.1,
      textShadow: "0 6px 24px rgba(0, 0, 0, 0.7), 0 2px 6px rgba(0, 0, 0, 0.45)",
    },
    subFont: jakarta,
    subStyle: {
      color: "#FFFFFF",
      fontSize: 34,
      fontWeight: 600,
      letterSpacing: 0.2,
      textShadow: "0 4px 18px rgba(0, 0, 0, 0.8), 0 2px 6px rgba(0, 0, 0, 0.55)",
    },
    calloutAccent: "#D8E2DC",
    pipBg: "rgba(216, 226, 220, 0.88)",
    pipBorder: "2px solid #FFFFFF",
    pipLabelColor: "#2C3531",
    pipLabelFont: outfit,
  },
};

const BeatScene: React.FC<{
  beat: Beat;
  themeName: ThemeName;
  transitionFrames: number;
  isLast: boolean;
}> = ({ beat, themeName, transitionFrames, isLast }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const theme = THEMES[themeName] ?? THEMES["modest-chic"];
  const effect = beat.textEffect ?? theme.defaultTextEffect;

  const rate = beat.playbackRate ?? 1;
  const startFrame = Math.round(beat.startSec * fps);
  const shiftDeg = beat.colorShift ?? 0;

  const clipFilter = `contrast(1.03) saturate(1.04) brightness(1.01) hue-rotate(${shiftDeg}deg)`;
  const bgScale = interpolate(frame, [0, durationInFrames], [1, beat.zoom ?? 1.05]);

  const titlePop = spring({ frame, fps, config: { damping: 13, stiffness: 130 } });
  const subPop = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 120 } });
  const pipPop = spring({ frame: frame - 5, fps, config: { damping: 12, stiffness: 115 } });

  const isBlur = effect === "blur-in";
  const isFadeUp = effect === "fade-up";

  const titleBlur = isBlur
    ? interpolate(frame, [0, 14], [14, 0], { extrapolateRight: "clamp" })
    : 0;
  const subBlur = isBlur
    ? interpolate(frame, [6, 20], [10, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const titleOpacity = isBlur
    ? interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" })
    : isFadeUp
      ? interpolate(frame, [0, 14], [0, 1], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : titlePop;

  const subOpacity = isBlur
    ? interpolate(frame, [6, 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : isFadeUp
      ? interpolate(frame, [6, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : subPop;

  const titleTransform = isBlur
    ? `scale(${interpolate(titleOpacity, [0, 1], [1.06, 1])})`
    : isFadeUp
      ? `translateY(${interpolate(frame, [0, 14], [24, 0], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })}px)`
      : `translateY(${interpolate(titlePop, [0, 1], [35, 0])}px) scale(${interpolate(titlePop, [0, 1], [0.9, 1])})`;

  const subTransform = isBlur
    ? "none"
    : isFadeUp
      ? `translateY(${interpolate(frame, [6, 20], [18, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })}px)`
      : `translateY(${interpolate(subPop, [0, 1], [22, 0])}px)`;

  const exitEnd = isLast
    ? durationInFrames
    : Math.max(6, durationInFrames - transitionFrames);
  const exitStart = Math.max(0, exitEnd - 6);
  const exitOpacity = interpolate(frame, [exitStart, exitEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const safeTop = Math.min(beat.textTopPercent ?? 46, 50);
  const calloutList = beat.callouts ?? (beat.callout ? [beat.callout] : []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      {beat.splitSrc ? (
        <AbsoluteFill style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              position: "relative",
              flex: 1,
              overflow: "hidden",
              borderBottom: "3px solid rgba(255,255,255,0.85)",
            }}
          >
            <OffthreadVideo
              src={staticFile(beat.src)}
              startFrom={startFrame}
              playbackRate={rate}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: clipFilter,
                transform: `scale(${bgScale})`,
              }}
            />
            {beat.splitLabelA && (
              <div
                style={{
                  position: "absolute",
                  top: 175,
                  left: 48,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: "rgba(255,253,249,0.88)",
                  color: "#2E2A26",
                  fontFamily: theme.subFont,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {beat.splitLabelA}
              </div>
            )}
          </div>
          <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
            <OffthreadVideo
              src={staticFile(beat.splitSrc)}
              startFrom={Math.round((beat.splitStartSec ?? 0.5) * fps)}
              playbackRate={rate}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: clipFilter,
                transform: `scale(${bgScale})`,
              }}
            />
            {beat.splitLabelB && (
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  left: 48,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: "rgba(255,253,249,0.88)",
                  color: "#2E2A26",
                  fontFamily: theme.subFont,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {beat.splitLabelB}
              </div>
            )}
          </div>
        </AbsoluteFill>
      ) : (
        <OffthreadVideo
          src={staticFile(beat.src)}
          startFrom={startFrame}
          playbackRate={rate}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: clipFilter,
            transform: `scale(${bgScale})`,
          }}
        />
      )}

      {/* Subtle editorial color grade overlay */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(250, 245, 238, 0.07) 0%, rgba(0, 0, 0, 0) 38%, rgba(22, 18, 16, 0.34) 100%)",
          mixBlendMode: "soft-light",
        }}
      />

      {/* Staggered Side-Aligned Floating Callouts (1–3 per clip) */}
      {calloutList.map((c, idx) => {
        const segLen = durationInFrames / calloutList.length;
        const cStart =
          c.startSec !== undefined
            ? Math.round(c.startSec * fps)
            : Math.round(idx * segLen + 4);
        const cEnd =
          c.endSec !== undefined
            ? Math.round(c.endSec * fps)
            : Math.round((idx + 1) * segLen - 2);
        if (frame < cStart || frame > cEnd) return null;

        const cPop = spring({
          frame: frame - cStart,
          fps,
          config: { damping: 14, stiffness: 130 },
        });
        const cExit = interpolate(frame, [cEnd - 5, cEnd], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: `${c.topPercent}%`,
              left: `${c.leftPercent}%`,
              display: "flex",
              flexDirection: c.pointRight ? "row-reverse" : "row",
              alignItems: "center",
              gap: 10,
              opacity: cPop * cExit * exitOpacity,
              transform: `translateX(${interpolate(cPop, [0, 1], [-18, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: theme.calloutAccent,
                boxShadow: "0 0 0 6px rgba(255,255,255,0.28)",
              }}
            />
            <div
              style={{
                width: 34,
                height: 2,
                backgroundColor: theme.calloutAccent,
                opacity: 0.88,
              }}
            />
            <span
              style={{
                fontFamily: theme.subFont,
                fontSize: 28,
                fontWeight: 600,
                color: "#FFFDF9",
                textShadow: "0 2px 10px rgba(0,0,0,0.7)",
                background: "rgba(0,0,0,0.32)",
                backdropFilter: "blur(8px)",
                padding: "8px 16px",
                borderRadius: 12,
                border: `1px solid ${theme.calloutAccent}66`,
              }}
            >
              {c.text}
            </span>
          </div>
        );
      })}

      {beat.pip && (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 52,
            width: 260,
            padding: "10px 10px 14px 10px",
            borderRadius: 28,
            background: theme.pipBg,
            backdropFilter: "blur(16px)",
            border: theme.pipBorder,
            boxShadow: "0 20px 40px rgba(0,0,0,0.28)",
            transform: `scale(${pipPop}) rotate(${interpolate(pipPop, [0, 1], [-8, -2])}deg)`,
            opacity: pipPop * exitOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <div
            style={{
              width: 236,
              height: 236,
              borderRadius: 20,
              overflow: "hidden",
            }}
          >
            <OffthreadVideo
              src={staticFile(beat.pip.src)}
              startFrom={Math.round(beat.pip.startSec * fps)}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: clipFilter,
                transform: "scale(1.6)",
              }}
            />
          </div>
          <span
            style={{
              color: theme.pipLabelColor,
              fontSize: 22,
              fontWeight: 700,
              fontFamily: theme.pipLabelFont,
              lineHeight: 1.15,
            }}
          >
            {beat.pip.label}
          </span>
        </div>
      )}

      {/* Invisible soft dark radial glow behind OST for contrast over prints */}
      <div
        style={{
          position: "absolute",
          top: `${Math.max(0, safeTop - 4)}%`,
          left: 80,
          right: 80,
          height: 260,
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.36) 0%, rgba(0,0,0,0) 72%)",
          opacity: exitOpacity * titleOpacity,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: `${safeTop}%`,
          left: 165,
          right: 165,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: exitOpacity,
        }}
      >
        <div
          style={{
            fontFamily: theme.titleFont,
            lineHeight: 1.15,
            textWrap: "balance",
            filter: isBlur ? `blur(${titleBlur}px)` : "none",
            transform: titleTransform,
            opacity: titleOpacity,
            ...theme.titleStyle,
          }}
        >
          {beat.title}
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: theme.subFont,
            lineHeight: 1.25,
            textWrap: "balance",
            filter: isBlur ? `blur(${subBlur}px)` : "none",
            transform: subTransform,
            opacity: subOpacity,
            ...theme.subStyle,
          }}
        >
          {beat.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AilinTemplate: React.FC<TimelineProps> = ({
  theme = "modest-chic",
  transitionFrames = 6,
  beats = defaultTimeline.beats as Beat[],
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TransitionSeries>
        {beats.map((beat, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence
              durationInFrames={Math.round(beat.durationSec * fps)}
            >
              <BeatScene
                beat={beat}
                themeName={theme}
                transitionFrames={transitionFrames}
                isLast={i === beats.length - 1}
              />
            </TransitionSeries.Sequence>
            {i < beats.length - 1 && (
              <TransitionSeries.Transition
                presentation={fade()}
                timing={linearTiming({ durationInFrames: transitionFrames })}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
