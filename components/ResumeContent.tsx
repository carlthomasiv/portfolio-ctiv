"use client";

import profile from "@/data/profile.json";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const experience = profile.experience;

const publications = profile.publications;

const skills = profile.skills;

export function ResumeContent() {
  return (
    <div className="w-full px-6 md:px-12">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <section style={{ paddingTop: "clamp(40px, 6vw, 80px)", paddingBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
            >
              <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>
                Resume
              </p>
              <h1 style={{ fontFamily: "var(--font-dm-serif-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 400, lineHeight: 1.1, color: "var(--text)", margin: "0 0 12px", letterSpacing: "-0.01em" }}>
                Carl Thomas
              </h1>
              <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", color: "var(--text-muted)", margin: "0 0 16px" }}>
                {profile.title} at {profile.employer}
              </p>
              <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)" }}>
                {profile.contacts.email} · {profile.location}
              </p>
            </motion.div>

            <motion.a
              href="/images/CarlThomasResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="hover:[border-color:var(--border-strong)] hover:[background:var(--bg-card)] hover:[box-shadow:0_2px_6px_rgba(0,0,0,0.03)]"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "12px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--text)",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                padding: "10px 20px",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease",
                alignSelf: "flex-start",
                marginTop: "40px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Download size={14} strokeWidth={1.5} />
              Download PDF
            </motion.a>
          </div>
        </section>

        {/* Experience */}
        <section style={{ paddingBottom: "56px" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "32px" }}
          >
            Experience
          </motion.p>

          <div>
            {experience.map((item, i) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: EASE }}
                style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: "16px" }}
              >
                {/* Spine */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ height: "18px", flexShrink: 0 }} />
                  <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: "1px solid var(--border)", backgroundColor: "var(--bg)", flexShrink: 0, position: "relative", zIndex: 1 }} />
                  {i < experience.length - 1 && (
                    <div style={{ flex: 1, width: "1px", backgroundColor: "var(--border)", marginBottom: "-18px" }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingTop: "18px", paddingBottom: "32px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap", marginBottom: "2px" }}>
                    <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>
                      {item.company}
                    </span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)" }}>
                      {item.role}
                    </span>
                  </div>
                  <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)", margin: "0 0 14px" }}>
                    {item.period} · {item.location}
                  </p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                    {item.bullets.map((bullet, bi) => (
                      <li key={bi} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                        <span style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: "4px", fontSize: "14px", lineHeight: 1 }}>•</span>
                        <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: "14px", lineHeight: 1.65, color: "var(--text-muted)" }}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section style={{ paddingBottom: "56px" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "28px" }}
          >
            Publications
          </motion.p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {publications.map((pub, i) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.5, ease: EASE }}
              >
                <a
                  href={pub.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  style={{ textDecoration: "none" }}
                >
                  <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-150" style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)", margin: "0 0 4px", display: "flex", alignItems: "center", gap: "6px" }}>
                    {pub.title}
                    <ExternalLink size={15} strokeWidth={1.5} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                  </p>
                  <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)", margin: 0 }}>
                    {pub.role} · {pub.publisher}
                  </p>
                </a>
              </motion.div>
            ))}
          </div>
        </section>

{/* Skills */}
        <section style={{ paddingBottom: "96px" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "28px" }}
          >
            Skills
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
          >
            {skills.map((skill) => (
              <span
                key={skill}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.04em",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "5px 10px",
                }}
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </section>

      </div>
    </div>
  );
}
