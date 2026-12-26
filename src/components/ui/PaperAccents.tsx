import type { CSSProperties } from "react";

type TapeTone = "mint" | "yellow" | "blush" | "lavender" | "sky" | "cream";

const tapeColorMap: Record<TapeTone, string> = {
  mint: "rgba(168, 229, 190, 0.78)",
  yellow: "rgba(245, 206, 85, 0.75)",
  blush: "rgba(255, 200, 214, 0.78)",
  lavender: "rgba(217, 204, 255, 0.8)",
  sky: "rgba(200, 226, 255, 0.82)",
  cream: "rgba(243, 234, 210, 0.85)",
};

export function WashiTape({
  tone = "mint",
  className = "",
  rotate = -3,
}: {
  tone?: TapeTone;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-16 rounded-[2px] border border-[#17191E]/10 shadow-sm backdrop-blur-[1px] ${className}`}
      style={{
        backgroundColor: tapeColorMap[tone],
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
}

export function SmileyBadge({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 88"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="44"
        cy="44"
        r="38"
        fill="#F5CE55"
        stroke="#17191E"
        strokeWidth="3.2"
      />
      <ellipse cx="32" cy="36" rx="3.4" ry="7.2" fill="#17191E" />
      <ellipse cx="56" cy="36" rx="3.4" ry="7.2" fill="#17191E" />
      <path
        d="M27 52C31.5 63.5 56.5 63.5 61 52"
        stroke="#17191E"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DaisyStamp({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <g fill="#F06B93">
        <circle cx="20" cy="10" r="6" />
        <circle cx="29.5" cy="16.9" r="6" />
        <circle cx="25.9" cy="28.1" r="6" />
        <circle cx="14.1" cy="28.1" r="6" />
        <circle cx="10.5" cy="16.9" r="6" />
      </g>
      <circle cx="20" cy="20" r="5" fill="#F5CE55" />
    </svg>
  );
}

export function TargetStamp({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="#23965A" stroke="#17191E" strokeWidth="2" />
      <circle cx="20" cy="20" r="10.5" fill="#FFFFFF" stroke="#17191E" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="5.2" fill="#23965A" />
    </svg>
  );
}

export function SparkleMark({
  className = "w-5 h-5",
  color = "#F5CE55",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
        fill={color}
      />
    </svg>
  );
}

export function HandArrow({
  className = "w-7 h-7",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 36"
      className={className}
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M6 30C12 22 20 14 33 7"
        stroke="#17191E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23 5.5L34 6.5L29 16"
        stroke="#17191E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkyDoodleLoop({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 96 76"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 66C14 36 32 10 52 14C66 17 64 42 46 42C28 42 29 16 49 12C69 8 84 26 88 52"
        stroke="#F5CE55"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SkyDoodleWaves({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 88 56"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 14C10 22 18 22 22 14M28 14C32 22 40 22 44 14M50 14C54 22 62 22 66 14M72 14C76 22 82 22 84 16M16 32C20 40 28 40 32 32M38 32C42 40 50 40 54 32M60 32C64 40 72 40 76 32M28 46C32 52 40 52 44 46M50 46C54 52 62 52 66 46"
        stroke="#BFE0FF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SkyDoodleSemicircle({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 110 92"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 36C28 6 70 8 78 38L12 36Z"
        stroke="#D8F05C"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 68C48 88 86 78 96 48L28 68Z"
        stroke="#D8F05C"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SkyDoodleConfetti({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 92 78"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="30"
        width="16"
        height="16"
        rx="3"
        transform="rotate(-14 10 30)"
        fill="#6CE09C"
      />
      <path
        d="M44 42L56 26L62 44L78 24"
        stroke="#FFC2D1"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 62L46 54L56 62L46 70L36 62Z"
        fill="#5CA4FF"
      />
    </svg>
  );
}
