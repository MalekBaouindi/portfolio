import { ImageResponse } from "next/og";

export const alt = "Malek Baouindi — Cloud / DevSecOps & IA appliquée";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["Cloud", "DevSecOps", "IA appliquée", "Full-stack"];
const colors = ["#22d3ee", "#34d399", "#a78bfa", "#fbbf24"];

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
          background: "#070912",
          backgroundImage:
            "radial-gradient(circle at 12% 10%, rgba(139,92,246,0.45), transparent 45%), radial-gradient(circle at 92% 30%, rgba(34,211,238,0.30), transparent 40%), linear-gradient(rgba(139,92,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 44px 44px, 44px 44px",
          color: "#e6f1ec",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            color: "#22d3ee",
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
                border: `2px solid ${colors[i]}66`,
                background: `${colors[i]}1a`,
                color: colors[i],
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
