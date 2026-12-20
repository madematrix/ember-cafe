import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Favicon generated from the config: first letter of the logo on the accent color.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
        background: business.colors.ink, color: business.colors.cream, fontSize: 112, fontFamily: "serif", borderRadius: 0 }}>
        <span style={{ display: "flex" }}>{business.logoText.charAt(0)}</span>
        <span style={{ position: "absolute", width: 26, height: 26, borderRadius: 26, background: business.colors.accent, right: 32, bottom: 32 }} />
      </div>
    ),
    size
  );
}
