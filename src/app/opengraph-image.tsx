import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Ravindra Singh — Personal Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const stats = [
    {
      value: profile.stats.problems,
      label: "DSA PROBLEMS",
    },
    {
      value: profile.stats.projects,
      label: "PROJECTS",
    },
    {
      value: profile.stats.mentored,
      label: "JUNIORS MENTORED",
    },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08080b",
          backgroundImage:
            "radial-gradient(circle at 85% 25%, #261646, transparent 55%)",
          padding: "55px 65px",
          color: "#f4f4f5",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              color: "#a78bfa",
              fontSize: 18,
              letterSpacing: 5,
            }}
          >
            PERSONAL PORTFOLIO / 2026
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 75,
              height: 75,
              border: "1px solid #8b5cf6",
              borderRadius: 20,
              background: "#211830",
              color: "#c4b5fd",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            RS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 94,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1,
            }}
          >
            Ravindra
          </div>

          <div
            style={{
              fontSize: 94,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1,
              color: "#a78bfa",
            }}
          >
            Singh.
          </div>

          <div
            style={{
              fontSize: 28,
              color: "#d4d4d8",
              marginTop: 24,
            }}
          >
            Software Developer · Problem Solver
          </div>

          <div
            style={{
              fontSize: 20,
              color: "#a1a1aa",
              marginTop: 10,
            }}
          >
            Computer Science — NSUT, New Delhi
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid #352748",
            paddingTop: 28,
            gap: 100,
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#c4b5fd",
                }}
              >
                {stat.value}
              </div>

              <div
                style={{
                  marginTop: 8,
                  fontSize: 15,
                  color: "#a1a1aa",
                  letterSpacing: 2,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}