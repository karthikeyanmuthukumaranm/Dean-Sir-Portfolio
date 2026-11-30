import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b1e3d 0%, #1e3a8a 100%)",
          borderRadius: 7,
          border: "1.5px solid #d97706",
          color: "#ffffff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 0.5,
          fontFamily: "Georgia, serif",
        }}
      >
        KS
      </div>
    ),
    { ...size }
  );
}
