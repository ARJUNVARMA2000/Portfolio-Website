import { ImageResponse } from "next/og";
import { getCaseStudy } from "@/content/case-studies";

export const alt = "Arjun Varma project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  const title = cs?.title ?? "Project case study";
  const metrics = cs?.metrics.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background: "#f8faff",
          color: "#101728",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          <span>Arjun Varma · Case study</span>
          <span style={{ color: "#2049d5" }}>{cs?.status ?? "shipped"}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
          <span style={{ color: "#515e73", fontSize: 22, marginBottom: 18 }}>{cs?.org}</span>
          <span style={{ fontWeight: 700, fontSize: 78, lineHeight: 1.04, letterSpacing: "-0.06em" }}>{title}</span>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #dfe5ef", paddingTop: 25, gap: 70 }}>
          {metrics.map((metric) => (
            <div key={metric.label} style={{ display: "flex", flexDirection: "column", maxWidth: 270 }}>
              <span style={{ color: "#2049d5", fontSize: 32, fontWeight: 600 }}>{metric.value}</span>
              <span style={{ color: "#515e73", fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 7 }}>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
