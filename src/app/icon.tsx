import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#141413",
        color: "#faf9f6",
        fontSize: 15,
        fontWeight: 600,
        fontFamily: "monospace",
        borderRadius: 4,
        border: "1.5px solid #c2410c",
      }}
    >
      SC
    </div>,
    { ...size }
  );
}
