import { ImageResponse } from "next/og";

export const alt = "Malek Baouindi — Cloud / DevSecOps & IA appliquée";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["Cloud", "DevSecOps", "IA appliquée", "Full-stack"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#05070a",
          backgroundImage:
            "linear-gradient(rgba(57,255,157,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,157,0.07) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          color: "#e6f1ec",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            color: "#5ec8ff",
          }}
        >
          WHOAMI
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 110,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#e6f1ec",
          }}
        >
          Malek Baouindi
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
          {tags.map((t, i) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid rgba(57,255,157,0.4)",
                background: "rgba(57,255,157,0.06)",
                color: "#39ff9d",
                fontSize: 28,
              }}
            >
              {`0${i + 1} // ${t}`}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 30,
            color: "rgba(230,241,236,0.65)",
          }}
        >
          Élève ingénieur ESPRIT · Recherche un stage de fin d&apos;études (PFE)
        </div>
      </div>
    ),
    size,
  );
}
