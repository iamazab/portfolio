import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "Mohamed Azab, Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#fafaf8", color: "#171a1f", fontFamily: "Arial, sans-serif" }}>
        <div style={{ fontSize: 28, color: "#0f766e", fontWeight: 600 }}>Senior Software Engineer</div>
        <div style={{ fontSize: 96, lineHeight: 1.05, marginTop: 24, fontWeight: 600 }}>Mohamed Azab</div>
        <div style={{ fontSize: 34, marginTop: 28, color: "#5c626b", maxWidth: 920, lineHeight: 1.35 }}>AI agent tools and MCP servers with 140+ typed tools. Based in Cairo, working remotely.</div>
      </div>
    ),
    size,
  );
}
