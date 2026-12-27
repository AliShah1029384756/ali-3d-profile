import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Syed Muhammad Ali Naqvi — Beyond the Screen";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "68px 76px",
          color: "#edf6ff",
          background:
            "radial-gradient(circle at 78% 40%, rgba(31,126,213,.34), transparent 34%), linear-gradient(135deg, #050914 0%, #0a1730 58%, #07101f 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(117,190,255,.55)",
              color: "#9bd4ff",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            AN
          </div>
          <div style={{ color: "#9bb8d5", fontSize: 17, letterSpacing: 4 }}>
            DIGITAL IDENTITY
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#79bfff", fontSize: 18, letterSpacing: 5 }}>
            SOFTWARE ENGINEERING · AI · EDUCATION
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            <span>SYED MUHAMMAD</span>
            <span style={{ color: "#8ecbff" }}>ALI NAQVI.</span>
          </div>
          <div style={{ color: "#c0d2e5", fontSize: 25 }}>
            Full-Stack Software Engineer · AI Integration · CS Educator
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#7894b3",
            fontSize: 16,
            letterSpacing: 3,
          }}
        >
          <span>BEYOND THE SCREEN</span>
          <span>ALI-3D-PROFILE.VERCEL.APP</span>
        </div>
      </div>
    ),
    size
  );
}
