import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon generated from the config: first letter of the logo on the accent color.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
        background: business.colors.ink, color: business.colors.cream, fontSize: 42, fontFamily: "serif", borderRadius: 14 }}>
        <span style={{ display: "flex" }}>{business.logoText.charAt(0)}</span>
        <span style={{ position: "absolute", width: 10, height: 10, borderRadius: 10, background: business.colors.accent, right: 12, bottom: 12 }} />
      </div>
    ),
    size
  );
}
