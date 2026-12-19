"use client";
import { useEffect, useRef, useState } from "react";

/** Plain <img> that quietly disappears if the file isn't there yet (the gradient behind it shows instead). */
export default function SafeImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);

  // catches images that already failed before React attached the onError handler
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);

  if (!ok) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} onError={() => setOk(false)} className={className} />;
}