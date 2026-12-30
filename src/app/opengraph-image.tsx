import { ImageResponse } from "next/og";

export const alt = "Syed Muhammad Ali Naqvi — Beyond the Screen";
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
          padding: "68px 76px",
          color: "#eef6ff",
          background: "radial-gradient(ellipse at 78% 42%, #123d69 0%, #09172b 34%, #050914 72%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 54, height: 54, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #65b8ff", borderRadius: 12, color: "#c8e6ff", fontSize: 19, fontWeight: 700 }}>AN</div>
          <div style={{ color: "#9db8d5", fontSize: 17, letterSpacing: 4 }}>DIGITAL PROFILE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ color: "#83c4ff", fontSize: 18, letterSpacing: 7, marginBottom: 22 }}>SYED MUHAMMAD</div>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 72, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>ALI NAQVI<span style={{ color: "#83c4ff" }}>.</span></div>
          <div style={{ color: "#c6d9ed", fontSize: 25, marginTop: 28 }}>Full-Stack Software Engineer · AI Integration</div>
          <div style={{ color: "#8fa6c1", fontSize: 21, marginTop: 12 }}>Computer Science Educator</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #29425e", paddingTop: 22, color: "#8fa6c1", fontSize: 16, letterSpacing: 3 }}>
          <span>BEYOND THE SCREEN</span>
          <span>PAKISTAN</span>
        </div>
        <div style={{ position: "absolute", right: 95, top: 160, width: 250, height: 250, border: "1px solid #438bc4", borderRadius: 999, opacity: 0.24 }} />
        <div style={{ position: "absolute", right: 130, top: 195, width: 180, height: 180, border: "1px solid #8ce8ff", borderRadius: 999, opacity: 0.28 }} />
      </div>
    ),
    { ...size },
  );
}
