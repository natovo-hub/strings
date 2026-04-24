import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            background: "linear-gradient(135deg, #a78bfa, #ec4899)",
            borderRadius: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 72,
            fontWeight: 300,
            fontFamily: "serif",
            letterSpacing: "-4px",
          }}
        >
          S
        </div>
      </div>
    ),
    { ...size }
  )
}
