import { ImageResponse } from "next/og";
import { getLogoDataUri } from "@/lib/site-logo";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const runtime = "nodejs";
export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoSrc = await getLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Blue accent bar at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            backgroundColor: "#2563EB",
          }}
        />

        {/* Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={380}
          height={107}
          style={{ objectFit: "contain" }}
          alt={SITE_NAME}
        />

        {/* Tagline */}
        <p
          style={{
            marginTop: 36,
            fontSize: 26,
            color: "#6b7280",
            letterSpacing: "0.015em",
            textAlign: "center",
            maxWidth: 780,
            lineHeight: 1.4,
          }}
        >
          {SITE_TAGLINE}
        </p>

        {/* URL */}
        <p
          style={{
            marginTop: 20,
            fontSize: 20,
            color: "#2563EB",
            letterSpacing: "0.03em",
          }}
        >
          neurarecruitment.com
        </p>

        {/* Subtle bottom border */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: "#f3f4f6",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
