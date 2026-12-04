"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const photoSlots = [
  { role: "Speaker", event: "Women in Tech Mumbai", desc: "On stage on AI and community building." },
  { role: "Workshop Lead", event: "Faculty Training Session", desc: "AI and design thinking at Atlas SkillTech University." },
  { role: "Organizer", event: "ETHMumbai Hackathon", desc: "India's large-scale Ethereum developer conference." },
  { role: "Mentor", event: "Python Bootcamp", desc: "Student developers at Symbiosis International University." },
];

const roles = [
  { role: "Hackathon Judge", org: "ThinkAI", desc: "Assessed student AI projects and delivered structured feedback." },
  { role: "WTM Ambassador (2023)", org: "Google", desc: "Led AI and digital literacy workshops across India." },
  { role: "Hackathon Organizer", org: "ETHMumbai", desc: "Built and ran India's large-scale Ethereum developer conference." },
  { role: "Hackathon Organizer", org: "Hack The League 3", desc: "End-to-end organization of a multi-track developer hackathon." },
  { role: "Faculty Trainer", org: "Atlas SkillTech University", desc: "Delivered AI and design thinking training for faculty staff." },
  { role: "Python Mentor", org: "Symbiosis International University", desc: "Ran programming bootcamps for early-stage developers." },
  { role: "Community Volunteer", org: "Google Developer Groups", desc: "Event support and community building for GDG Mumbai." },
  { role: "Host", org: "DevCon Builders Evening", desc: "Hosted the builders evening at DevCon." },
];

export default function Community() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section className="section" id="community" ref={ref} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}
        >
          <span className="section-num">05</span>
          <h2 className="section-heading" style={{ fontSize: "clamp(32px,5vw,64px)" }}>
            Leadership
          </h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{ fontSize: 16, color: "#888899", marginBottom: 56, maxWidth: 500, lineHeight: 1.7 }}
        >
          Things I have done outside the lab.
        </motion.p>

        {/* Photo grid — replace placeholder paths with real photos */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 60 }} className="photo-grid">
          {photoSlots.map((item, i) => (
            <motion.div key={item.event}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.14 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderRadius: 10, overflow: "hidden", position: "relative",
                background: "#0E0E0E", height: 220,
                border: "1px solid rgba(255,255,255,0.05)",
                display: "flex", flexDirection: "column",
                justifyContent: "space-between", padding: "20px 20px 18px",
              }}
            >
              {/* Large watermark number */}
              <span style={{
                position: "absolute", right: 10, bottom: -20, zIndex: 0,
                fontFamily: "var(--font-display)", fontWeight: 700,
                fontSize: 140, lineHeight: 1, letterSpacing: "-0.04em",
                color: "rgba(255,255,255,0.025)",
                userSelect: "none", pointerEvents: "none",
              }}>{String(i + 1).padStart(2, "0")}</span>

              {/* Role badge */}
              <span style={{
                display: "inline-block", zIndex: 1,
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 9, fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: "#f97066",
                border: "1px solid rgba(249,112,102,0.2)",
                borderRadius: 3, padding: "3px 8px",
                alignSelf: "flex-start",
              }}>{item.role}</span>

              {/* Event name + desc */}
              <div style={{ zIndex: 1 }}>
                <p style={{
                  fontFamily: "var(--font-display, sans-serif)",
                  fontSize: 16, fontWeight: 700,
                  color: "#F0EEFF", lineHeight: 1.25, marginBottom: 7,
                }}>{item.event}</p>
                <p style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize: 11, color: "#333344", lineHeight: 1.55,
                }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Role grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)",
          gap: 1, border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 10, overflow: "hidden",
        }} className="roles-grid">
          {roles.map((r, i) => (
            <motion.div key={r.role + r.org}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.32 + i * 0.04 }}
              style={{
                padding: "20px 18px",
                background: "#0A0A0A",
                borderRight: "1px solid rgba(255,255,255,0.07)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <p style={{ fontFamily: "var(--font-body, sans-serif)", fontSize: 13, fontWeight: 700, color: "#F0EEFF", lineHeight: 1.3, marginBottom: 4 }}>{r.role}</p>
              <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#f97066", fontWeight: 700, marginBottom: 8, letterSpacing: "0.04em" }}>{r.org}</p>
              <p style={{ fontFamily: "var(--font-body, sans-serif)", fontSize: 11, color: "#444455", lineHeight: 1.55 }}>{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:900px){
          .photo-grid{grid-template-columns:1fr 1fr!important;}
          .roles-grid{grid-template-columns:1fr 1fr!important;}
        }
        @media(max-width:480px){
          .photo-grid{grid-template-columns:1fr!important;}
          .roles-grid{grid-template-columns:1fr!important;}
        }
      `}</style>
    </section>
  );
}
