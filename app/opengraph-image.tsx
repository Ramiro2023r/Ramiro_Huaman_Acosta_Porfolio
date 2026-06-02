import { ImageResponse } from "next/og";

export const alt = "Ramiro Huaman Acosta | Backend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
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
          background: "#0A0A0F",
          color: "#E8E8F0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -150,
            left: -50,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(123,47,190,0.12) 0%, transparent 70%)",
          }}
        />
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            background: "linear-gradient(135deg, #00D4FF, #7B2FBE)",
            backgroundClip: "text",
            color: "transparent",
            margin: 0,
          }}
        >
          Ramiro Huaman Acosta
        </h1>
        <p
          style={{
            fontSize: 28,
            color: "#6B7280",
            margin: "12px 0 0",
          }}
        >
          Backend Developer · Java & Spring Boot
        </p>
      </div>
    ),
    { ...size }
  );
}
