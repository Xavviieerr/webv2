import { ImageResponse } from "next/og";
import enCommon from "../../../public/locales/en/common.json";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#05353A",
          color: "#FBF5EA",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#D4E8EA",
          }}
        >
          Urhobo Language &amp; Culture
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 118,
              fontWeight: 700,
              lineHeight: 1,
              color: "#FFFFFF",
            }}
          >
            Guọnọ
          </div>
          <div style={{ fontSize: 38, lineHeight: 1.25, color: "#FBEDCA" }}>
            {`${enCommon.revivingUrhobo}. ${enCommon.connectingPeople}.`}
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#D4E8EA" }}>
          guono.up.railway.app
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
