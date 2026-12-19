"use client";
import Button from "./Button";
import { SPONSORSHIP_DECK_URL } from "@/lib/data";

/** "Download sponsorship deck" — the only sponsorship call to action. */
export default function DeckButton({ variant = "sky", size = "md", note = true }: { variant?: "sky" | "navy" | "white" | "light"; size?: "sm" | "md" | "lg"; note?: boolean }) {
  const ready = SPONSORSHIP_DECK_URL.trim() !== "";
  return (
    <div>
      <Button href={ready ? SPONSORSHIP_DECK_URL : "/sponsorship"} variant={variant} size={size} download={ready} disabled={!ready} sparkle={ready}>
        Download sponsorship deck
      </Button>
      {!ready && note && <p className="mt-3 text-xs opacity-60">The deck will be available here soon.</p>}
    </div>
  );
}