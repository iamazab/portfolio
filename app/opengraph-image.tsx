import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Mohamed Azab, Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0a0a10",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ fontSize: 28, color: "#afa0ff", fontWeight: 600 }}>
        Senior Software Engineer
      </div>
      <div
        style={{
          fontSize: 96,
          lineHeight: 1.05,
          marginTop: 24,
          fontWeight: 600,
        }}
      >
        Mohamed Azab
      </div>
      <div
        style={{
          fontSize: 34,
          marginTop: 28,
          color: "#cdc8db",
          maxWidth: 920,
          lineHeight: 1.35,
        }}
      >
        AI agents, MCP servers and full-stack products. Based in Cairo, working
        remotely.
      </div>
    </div>,
    size,
  );
}
