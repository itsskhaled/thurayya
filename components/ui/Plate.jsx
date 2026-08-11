"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Image plate.
 *
 * Photography for this project isn't shot yet, so each plate falls back to a
 * generated architectural composition drawn from the brand palette — sky wash,
 * ridge line, built mass, planting. Drop a file into /public/images and pass
 * `src` to swap any plate over to the real photograph; nothing else changes.
 */

/* Six deterministic scenes, tuned by hand rather than randomised. */
const SCENES = [
  { skyTop: "#dfd3c0", skyBottom: "#f2ece2", ridge: "#b7a68c", mass: "#f7f3ec", shade: "#d9cdb9", ground: "#c9b89c", sun: 0.24 },
  { skyTop: "#eae0d0", skyBottom: "#f7f3ec", ridge: "#c3b399", mass: "#f2ece2", shade: "#ddd1bd", ground: "#7d8460", sun: 0.7 },
  { skyTop: "#d7cab6", skyBottom: "#efe6d8", ridge: "#a2937b", mass: "#faf7f1", shade: "#cfc2ac", ground: "#b7a68c", sun: 0.5 },
  { skyTop: "#f0e7d9", skyBottom: "#e2d6c2", ridge: "#8b8478", mass: "#efe9df", shade: "#c6b59a", ground: "#5d6647", sun: 0.35 },
  { skyTop: "#cdbda3", skyBottom: "#e9dfd0", ridge: "#8f8471", mass: "#f7f3ec", shade: "#c9b89c", ground: "#98a077", sun: 0.78 },
  { skyTop: "#e5d9c6", skyBottom: "#f5f0e7", ridge: "#ada08a", mass: "#faf7f1", shade: "#d4c7b1", ground: "#6f7752", sun: 0.15 },
];

function GeneratedScene({ index, className }) {
  const s = SCENES[index % SCENES.length];
  const id = `plate-${index}`;
  const horizon = 118;

  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.skyTop} />
          <stop offset="100%" stopColor={s.skyBottom} />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.ground} stopOpacity="0.9" />
          <stop offset="100%" stopColor={s.ground} stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx={`${s.sun * 100}%`} cy="26%" r="52%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="200" height="200" fill={`url(#${id}-sky)`} />
      <rect width="200" height="200" fill={`url(#${id}-sun)`} />

      {/* Far ridge — the mountain backdrop, softened. */}
      <path
        d="M0 104 L26 88 L44 96 L70 74 L96 92 L120 78 L146 94 L170 84 L200 100 L200 130 L0 130 Z"
        fill={s.ridge}
        opacity="0.32"
      />
      {/* Near ridge. */}
      <path
        d="M0 116 L34 102 L58 110 L88 96 L112 108 L140 98 L168 110 L200 102 L200 134 L0 134 Z"
        fill={s.ridge}
        opacity="0.5"
      />

      {/* Built mass — flat roofs stepping down the terrace. */}
      <g>
        <rect x="52" y="96" width="52" height="24" fill={s.mass} />
        <rect x="104" y="104" width="34" height="16" fill={s.shade} />
        <rect x="36" y="108" width="16" height="12" fill={s.shade} />
        {/* Deep-set openings: one framed view each. */}
        <rect x="60" y="103" width="4" height="10" fill={s.ridge} opacity="0.55" />
        <rect x="70" y="103" width="14" height="10" fill={s.ridge} opacity="0.35" />
        <rect x="112" y="109" width="10" height="7" fill={s.ridge} opacity="0.45" />
        {/* Cantilevered slab. */}
        <rect x="48" y="94" width="60" height="2.5" fill={s.shade} />
      </g>

      {/* Ground plane. */}
      <rect x="0" y={horizon} width="200" height={200 - horizon} fill={`url(#${id}-ground)`} />

      {/* Olive trees — canopy blobs on thin trunks. */}
      <g fill={s.ground} opacity="0.85">
        <rect x="27" y="122" width="1.4" height="14" />
        <ellipse cx="27.7" cy="120" rx="9" ry="7" />
        <rect x="152" y="126" width="1.6" height="16" />
        <ellipse cx="152.8" cy="123" rx="11" ry="8.5" />
        <rect x="176" y="130" width="1.4" height="14" />
        <ellipse cx="176.7" cy="127" rx="8" ry="6.5" />
      </g>

      {/* Glass railing — the foreground plane. */}
      <g stroke={s.mass} strokeWidth="0.8" opacity="0.6">
        <line x1="0" y1="168" x2="200" y2="168" />
        <line x1="0" y1="184" x2="200" y2="184" />
      </g>
      <rect x="0" y="168" width="200" height="16" fill={s.mass} opacity="0.14" />
    </svg>
  );
}

export default function Plate({
  src,
  alt = "",
  index = 0,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  /* Focal point of the crop, as a CSS object-position value. A raw value
     rather than Tailwind's keywords: the subject is usually somewhere inside
     the frame, and `top`/`bottom` can only pin it to an edge. */
  focus = "50% 50%",
  className,
  children,
  ...rest
}) {
  return (
    <div className={cn("relative overflow-hidden bg-sand grain", className)} {...rest}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          style={{ objectPosition: focus }}
          className="object-cover"
        />
      ) : (
        <GeneratedScene index={index} />
      )}
      {children}
    </div>
  );
}
