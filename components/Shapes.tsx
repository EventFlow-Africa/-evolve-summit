import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** The brand's geometric shapes (X, chevron, E-block, ring, diamond). */
export function XShape({ color = "#2fe04a", ...p }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...p}>
      <path
        d="M22 8 50 36 78 8a8 8 0 0 1 11 0l3 3a8 8 0 0 1 0 11L64 50l28 28a8 8 0 0 1 0 11l-3 3a8 8 0 0 1-11 0L50 64 22 92a8 8 0 0 1-11 0l-3-3a8 8 0 0 1 0-11l28-28L8 22a8 8 0 0 1 0-11l3-3a8 8 0 0 1 11 0Z"
        fill={color}
      />
    </svg>
  );
}
export function ChevronShape({ color = "#1e88e5", ...p }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 70" fill="none" {...p}>
      <path d="M4 14C4 8 9 4 15 8l35 22L85 8c6-4 11 0 11 6v22c0 4-2 7-5 9L55 63c-3 2-7 2-10 0L9 45c-3-2-5-5-5-9Z" fill={color} />
    </svg>
  );
}
export function EShape({ color = "#b5169f", ...p }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...p}>
      <path d="M8 100V48C8 24 24 8 48 8h44v34H48c-4 0-6 2-6 6v6h50v30H42v16Z" fill={color} />
    </svg>
  );
}
export function RingShape({ color = "#e8920c", ...p }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" {...p}>
      <circle cx="50" cy="50" r="48" fill={color} />
      <circle cx="50" cy="50" r="27" fill="#0d1456" opacity=".9" />
      <circle cx="50" cy="56" r="13" fill={color} />
    </svg>
  );
}
export function DiamondShape({ color = "#2fe04a", ...p }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 60 100" fill="none" {...p}>
      <path d="M30 2 56 24c3 3 3 7 0 10L30 56 4 34c-3-3-3-7 0-10Z" fill={color} />
      <path d="M30 44 56 66c3 3 3 7 0 10L30 98 4 76c-3-3-3-7 0-10Z" fill={color} />
    </svg>
  );
}
export const SHAPES = [XShape, ChevronShape, EShape, RingShape, DiamondShape];
