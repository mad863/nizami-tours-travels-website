import { ImageResponse } from "next/og";
import { business } from "@/data/business";

export const size = {
  width: 1200,
  height: 630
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
          background: "#f0fdf4",
          color: "#14201c",
          fontFamily: "Arial, Helvetica, sans-serif",
          padding: "72px"
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 700, color: "#0f6b4f" }}>{business.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, lineHeight: 1.05, fontWeight: 900, maxWidth: 900 }}>
            Trusted Goa Airport Taxi & Local Cab Service
          </div>
          <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.35, color: "#334155", maxWidth: 900 }}>
            Airport transfers, sightseeing tours, family taxis and group travel across Goa.
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 26, fontWeight: 700 }}>
          <span style={{ background: "#0f6b4f", color: "white", padding: "16px 24px", borderRadius: 10 }}>Dabolim & Mopa</span>
          <span style={{ background: "#c49a34", color: "#14201c", padding: "16px 24px", borderRadius: 10 }}>Families & Groups</span>
        </div>
      </div>
    ),
    size
  );
}
