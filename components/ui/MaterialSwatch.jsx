"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Material sample shown by the Vision hover preview.
 *
 * Material photography isn't shot yet, so each swatch is drawn from the brand
 * palette: limestone strata, trowelled plaster, olive grain. Pass `src` to
 * swap any one over to a real photograph — nothing else changes.
 */

function Limestone() {
  return (
    <>
      <rect width="220" height="300" fill="#d6c9b1" />
      {/* Bedding planes — the giveaway of cut limestone. */}
      <g stroke="#bfae90" strokeWidth="1.4" opacity="0.7">
        {[26, 58, 97, 131, 168, 203, 241, 274].map((y, i) => (
          <path key={y} d={`M-10 ${y} Q 60 ${y - 4 + (i % 3)} 120 ${y + 2} T 230 ${y - 1}`} fill="none" />
        ))}
      </g>
      {/* Saw marks. */}
      <g stroke="#cabb9f" strokeWidth="0.8" opacity="0.55">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={i * 22} y1="0" x2={i * 22 + 14} y2="300" />
        ))}
      </g>
      <g fill="#b8a88b" opacity="0.45">
        {[
          [34, 72], [156, 44], [88, 148], [190, 176], [58, 214], [128, 262], [176, 118], [22, 176],
        ].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3.4" ry="2.2" />
        ))}
      </g>
    </>
  );
}

function Plaster() {
  return (
    <>
      <rect width="220" height="300" fill="#ece3d5" />
      {/* Trowel sweeps: broad, soft-ended arcs that overlap. */}
      <g fill="none" strokeLinecap="round" opacity="0.75">
        <path d="M-30 54 Q 90 12 250 62" stroke="#e0d4c0" strokeWidth="26" />
        <path d="M-30 118 Q 120 78 250 132" stroke="#f4eee3" strokeWidth="22" />
        <path d="M-30 182 Q 80 146 250 190" stroke="#e2d6c3" strokeWidth="28" />
        <path d="M-30 246 Q 130 210 250 254" stroke="#f2ebdf" strokeWidth="24" />
      </g>
      <g fill="none" stroke="#dbcdb7" strokeWidth="1" opacity="0.6">
        <path d="M-10 88 Q 110 58 240 96" />
        <path d="M-10 214 Q 100 182 240 222" />
      </g>
    </>
  );
}

function OliveWood() {
  return (
    <>
      <rect width="220" height="300" fill="#6d5f47" />
      {/* Grain running the length, bending around a knot. */}
      <g fill="none" stroke="#584c38" strokeWidth="2.2" opacity="0.85">
        {[18, 40, 62, 84, 136, 158, 180, 202].map((x) => (
          <path key={x} d={`M${x} -10 Q ${x + 16} 90 ${x + 2} 150 T ${x + 6} 310`} />
        ))}
      </g>
      <g fill="none" stroke="#84765b" strokeWidth="1.2" opacity="0.7">
        {[29, 51, 73, 147, 169, 191].map((x) => (
          <path key={x} d={`M${x} -10 Q ${x + 14} 96 ${x} 152 T ${x + 4} 310`} />
        ))}
      </g>
      {/* The knot the grain wraps around. */}
      <g>
        <ellipse cx="110" cy="150" rx="24" ry="34" fill="#4e432f" />
        <ellipse cx="110" cy="150" rx="14" ry="21" fill="#5d5039" />
        <ellipse cx="110" cy="150" rx="6" ry="9" fill="#453a29" />
      </g>
    </>
  );
}

const SWATCHES = [Limestone, Plaster, OliveWood];

export default function MaterialSwatch({ index = 0, src, alt = "", className }) {
  const Drawn = SWATCHES[index % SWATCHES.length];

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-sand", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="240px" className="object-cover" />
      ) : (
        <svg
          viewBox="0 0 220 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          role="presentation"
          aria-hidden="true"
        >
          <Drawn />
        </svg>
      )}
    </div>
  );
}
