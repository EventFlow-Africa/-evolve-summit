"use client";
import Button from "./Button";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/data";

/** Secondary call to action: opens WhatsApp with a ready-typed message. */
export default function WhatsAppButton({ size = "md", variant = "outline" }: { size?: "sm" | "md" | "lg"; variant?: "outline" | "ghost-dark" | "light" }) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  return (
    <Button href={href} external variant={variant} size={size} icon={false}>
      Discuss with the team
    </Button>
  );
}