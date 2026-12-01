import { ImageResponse } from "next/og";

export const alt = "Jaymin Patel — Full-Stack Builder and AI Specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f4f5",
          color: "#141416",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>
          jaymin7359@gmail.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 86, fontWeight: 800, letterSpacing: -3 }}>
            Jaymin Patel
          </div>
          <div style={{ display: "flex", fontSize: 48, fontWeight: 700, marginTop: 8 }}>
            <span style={{ color: "#8d8d93" }}>Full-Stack Builder &amp; </span>
            <span style={{ color: "#ff4d12" }}>AI Specialist</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#3f3f46" }}>
          Agentic workflows · RAG · React · Laravel · AWS
        </div>
      </div>
    ),
    { ...size },
  );
}
