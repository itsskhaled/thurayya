"use client";

import { cn } from "@/lib/utils";

/**
 * Hairline drawings for the amenities, one per facility.
 *
 * These replace photography on purpose: the page already speaks in drawn plans
 * (the site plan, the material swatches), so continuing that language here
 * costs a few kilobytes instead of a few hundred, and reads as one system
 * rather than a stock-photo wall.
 *
 * The drawings mix paths, circles and rects, so the section measures each
 * shape with `getTotalLength()` rather than relying on `pathLength` — that
 * attribute is per-shape, and setting it on the root `<svg>` does nothing.
 * Strokes inherit `currentColor`, so the section controls the colour.
 *
 * Order matches `amenities.items`.
 */

const VIEW = "0 0 220 130";

/* 01 — Olive grove: canopies over a ground line, terraced. */
function OliveGrove() {
  return (
    <>
      <path d="M0 112 H220" />
      <path d="M14 112 v-16 M14 96 a16 12 0 1 1 0.1 0" />
      <path d="M58 112 v-24 M58 88 a22 16 0 1 1 0.1 0" />
      <path d="M110 112 v-30 M110 82 a27 20 0 1 1 0.1 0" />
      <path d="M162 112 v-24 M162 88 a22 16 0 1 1 0.1 0" />
      <path d="M204 112 v-16 M204 96 a16 12 0 1 1 0.1 0" />
      <path d="M0 122 H84 M96 122 H220" strokeDasharray="3 5" />
    </>
  );
}

/* 02 — Infinity pool: section through the basin and its spill edge. */
function InfinityPool() {
  return (
    <>
      {/* Terrace and basin. */}
      <path d="M0 58 H26 V104 H150 V58" />
      <path d="M150 58 V96 H182" />
      {/* Water surface, level with the lip. */}
      <path d="M26 64 H150" />
      <path d="M32 70 H144 M32 76 H144" strokeDasharray="2 6" opacity="0.55" />
      {/* The spill. */}
      <path d="M150 64 q6 12 4 32" />
      <path d="M156 64 q7 14 5 32" opacity="0.6" />
      {/* Horizon beyond. */}
      <path d="M182 96 H220" strokeDasharray="4 4" />
      <path d="M168 40 H220" opacity="0.5" />
    </>
  );
}

/* 03 — Wellness: hammam dome pierced with light holes. */
function Wellness() {
  return (
    <>
      <path d="M22 112 H198" />
      <path d="M40 112 V72 M180 112 V72" />
      <path d="M40 72 a70 52 0 0 1 140 0" />
      {/* Oculus and the light it drops. */}
      <circle cx="110" cy="34" r="7" />
      <path d="M104 40 L92 112 M116 40 L128 112" strokeDasharray="3 5" opacity="0.6" />
      {/* Pierced stars either side. */}
      <circle cx="76" cy="46" r="2.4" />
      <circle cx="144" cy="46" r="2.4" />
      <circle cx="60" cy="62" r="2.4" />
      <circle cx="160" cy="62" r="2.4" />
      {/* Basin. */}
      <path d="M84 112 v-12 h52 v12" />
    </>
  );
}

/* 04 — Majlis: high timber ceiling over a seated room, hearth at the end. */
function Majlis() {
  return (
    <>
      <path d="M14 112 H206" />
      <path d="M22 112 V44 M198 112 V44" />
      <path d="M22 44 H198" />
      {/* Ceiling beams. */}
      {[38, 60, 82, 104, 126, 148, 170].map((x) => (
        <path key={x} d={`M${x} 44 V34`} />
      ))}
      <path d="M22 34 H198" opacity="0.6" />
      {/* Seating around the walls. */}
      <path d="M34 112 v-10 h56 v10 M130 112 v-10 h56 v10" opacity="0.7" />
      {/* Hearth. */}
      <path d="M100 112 v-18 h20 v18" />
      <path d="M106 94 q4 -10 8 0" opacity="0.6" />
    </>
  );
}

/* 05 — Promenade: a winding path in plan, planted along its length. */
function Promenade() {
  return (
    <>
      <path d="M0 46 C 46 26, 74 70, 116 58 S 186 40, 220 62" />
      <path d="M0 66 C 46 46, 74 90, 116 78 S 186 60, 220 82" />
      {[
        [26, 30], [64, 74], [98, 40], [140, 82], [176, 42], [206, 88],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
      ))}
      {/* Bank of the wadi below. */}
      <path d="M0 108 C 54 96, 96 120, 148 106 S 206 96, 220 104" strokeDasharray="4 5" opacity="0.55" />
    </>
  );
}

/* 06 — Private dining: one long table in plan, chairs both sides. */
function PrivateDining() {
  return (
    <>
      <rect x="46" y="52" width="128" height="26" rx="13" />
      {[58, 76, 94, 112, 130, 148].map((x) => (
        <path key={`t${x}`} d={`M${x} 52 v-12`} />
      ))}
      {[58, 76, 94, 112, 130, 148].map((x) => (
        <path key={`b${x}`} d={`M${x} 78 v12`} />
      ))}
      {/* Room. */}
      <path d="M18 24 H202 M18 106 H202" opacity="0.5" />
      <path d="M18 24 V106 M202 24 V106" opacity="0.5" strokeDasharray="4 5" />
    </>
  );
}

/* 07 — Courts: padel pair and a tennis court, sunk below grade. */
function Courts() {
  return (
    <>
      {/* Grade line, courts below it. */}
      <path d="M0 30 H220" strokeDasharray="4 5" opacity="0.55" />
      <rect x="16" y="46" width="58" height="66" />
      <path d="M16 79 H74" />
      <rect x="84" y="46" width="58" height="66" />
      <path d="M84 79 H142" />
      <rect x="152" y="40" width="52" height="78" />
      <path d="M152 79 H204" />
      <path d="M178 40 V118" strokeDasharray="3 5" opacity="0.6" />
    </>
  );
}

/* 08 — Concierge: a full day's dial, always attended. */
function Concierge() {
  return (
    <>
      <circle cx="110" cy="65" r="46" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const inner = i % 6 === 0 ? 36 : 41;
        return (
          <path
            key={i}
            d={`M${110 + Math.cos(a) * inner} ${65 + Math.sin(a) * inner} L${110 + Math.cos(a) * 46} ${65 + Math.sin(a) * 46}`}
            opacity={i % 6 === 0 ? 1 : 0.5}
          />
        );
      })}
      <path d="M110 65 V38" />
      <path d="M110 65 L131 76" />
      <circle cx="110" cy="65" r="2.5" />
    </>
  );
}

const GLYPHS = [
  OliveGrove,
  InfinityPool,
  Wellness,
  Majlis,
  Promenade,
  PrivateDining,
  Courts,
  Concierge,
];

export default function AmenityGlyph({ index = 0, className }) {
  const Drawing = GLYPHS[index % GLYPHS.length];

  return (
    <svg
      viewBox={VIEW}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-full w-full", className)}
      role="presentation"
      aria-hidden="true"
    >
      <Drawing />
    </svg>
  );
}
