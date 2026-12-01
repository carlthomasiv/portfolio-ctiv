"use client";

import profile from "@/data/profile.json";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const experience = profile.experience.slice(0, 5);

const publications = profile.publications;

const convictions = [
  {
    label: "Clarity is a competitive advantage.",
    body: "When people understand a system, they can do more with it. The underlying architecture of a product is one of the most consequential design decisions we make.",
  },
  {
    label: "Build beyond the demo.",
    body: "A breakthrough becomes meaningful when people can depend on it in their everyday work. That's where the hardest and most interesting design problems begin.",
  },
  {
    label: "Progress should empower people.",
    body: "As intelligent systems take on more responsibility, design must give people meaningful ways to understand, direct, and shape the outcome.",
  },
];

export function AboutContent() {
  return (
    <div className="w-full px-6 md:px-12">
      <div className="max-w-5xl mx-auto">

        {/* Opening */}
        <section style={{ paddingTop: "clamp(40px, 6vw, 80px)", paddingBottom: "32px" }}>
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 md:gap-12 items-stretch">
            {/* Photo — above on mobile (natural DOM order), left on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
              className="rounded-lg overflow-hidden relative [aspect-ratio:4/5] md:[aspect-ratio:auto] md:min-h-[360px]"
            >
              <Image
                src="/images/headshot.jpg"
                alt="Carl Thomas"
                fill
                style={{ objectFit: "cover", objectPosition: "center top" }}
                quality={95}
                priority
              />
            </motion.div>

            {/* Text — below on mobile, right on desktop */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "20px",
                }}
              >
                About
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-serif-display)",
                  fontSize: "clamp(26px, 3vw, 40px)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: "var(--text)",
                  margin: "0 0 24px",
                  letterSpacing: "-0.01em",
                }}
              >
                The promise of the frontier lies in what it unlocks for humanity.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                I&apos;ve always been fascinated by how things work. I tend to look beneath the surface, understand how the pieces fit together, and find ways to make something complicated feel remarkably natural.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                That curiosity has shaped my career. From cloud infrastructure and developer tools to autonomous agents and frontier AI, I&apos;ve gravitated toward problems where design can fundamentally change how people work with technology.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                Today, I&apos;m a {profile.title} at {profile.employer}, based in the San Francisco Bay Area. My focus is on the evolution of software development and what it means to build alongside increasingly intelligent systems.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}
              >
                I believe design has an important role in connecting technological progress with human potential. As technology becomes more capable, so should the people using it.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6, ease: EASE }}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  color: "var(--text-muted)",
                  margin: "0 0 28px",
                }}
              >
                Outside of work, you&apos;ll usually find me hiking, traveling, cooking, woodworking, or exploring new coffee spots with my wife and our two dogs.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  color: "var(--text-muted)",
                }}
              >
                {profile.experience.map((item) => item.company).join(" · ")}
              </motion.p>
            </div>
          </div>
        </section>


        {/* Experience */}
        <section style={{ paddingTop: "40px", paddingBottom: "32px" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "24px",
            }}
          >
            Experience
          </motion.p>

          <div>
            {experience.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.5, ease: EASE }}
                style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: "16px" }}
              >
                {/* Spine */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ height: "18px", flexShrink: 0 }} />
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "1px solid var(--border)",
                      backgroundColor: "var(--bg)",
                      flexShrink: 0,
                      position: "relative",
                      zIndex: 1,
                    }}
                  />
                  {i < experience.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        width: "1px",
                        backgroundColor: "var(--border)",
                        marginBottom: "-18px",
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingTop: "18px", paddingBottom: "36px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "4px",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)" }}>
                      {item.company}
                    </span>
                    <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.05em", color: "var(--text-muted)" }}>
                      {item.role}
                    </span>
                  </div>
                  <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.04em", color: "var(--text-muted)", margin: "0 0 10px" }}>
                    {item.period}
                  </p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "14px", lineHeight: 1.65, color: "var(--text-muted)", margin: 0 }}>
                    {item.note}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Previously */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.4 }}
              style={{ paddingLeft: "44px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}
            >
              <span style={{ fontFamily: "var(--font-dm-mono)", fontSize: "12px", letterSpacing: "0.05em", color: "var(--text-muted)" }}>
                Previously: Meta · Google · Microsoft
              </span>
              <Link
                href="/resume"
                className="link-hover"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "1px",
                  lineHeight: 1,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                Full history
                <ArrowRight size={12} strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </section>


        {/* Convictions + Writing */}
        <section style={{ paddingTop: "40px", paddingBottom: "56px" }}>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-12 md:gap-16 items-start">

            {/* Convictions */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                Convictions
              </motion.p>

              <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                {convictions.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: EASE }}
                  >
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "15px", fontWeight: 500, color: "var(--text)", margin: "0 0 8px" }}>
                      {c.label}
                    </p>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "14px", lineHeight: 1.7, color: "var(--text-muted)", margin: 0 }}>
                      {c.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Writing */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "24px",
                }}
              >
                Writing
              </motion.p>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {publications.map((pub, i) => (
                  <motion.div
                    key={pub.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.5, ease: EASE }}
                  >
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                      style={{ textDecoration: "none", display: "block" }}
                    >
                      <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-150" style={{
                        fontFamily: "var(--font-dm-sans)",
                        fontSize: "14px",
                        fontWeight: 500,
                        lineHeight: 1.45,
                        color: "var(--text)",
                        margin: "0 0 5px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "5px",
                      }}>
                        <span>{pub.title}</span>
                        <ExternalLink size={12} strokeWidth={1.5} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: "3px" }} />
                      </p>
                      <p style={{ fontFamily: "var(--font-dm-mono)", fontSize: "11px", letterSpacing: "0.05em", color: "var(--text-muted)", margin: 0 }}>
                        {pub.role} · {pub.publisher}
                      </p>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
