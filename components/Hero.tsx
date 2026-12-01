"use client";

import profile from "@/data/profile.json";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: EASE },
  }),
};

export function Hero() {
  return (
    <section className="w-full px-6 md:px-12 pt-20 pb-24">
      <div className="max-w-5xl mx-auto">
      <div className="max-w-2xl flex flex-col gap-6">

        {/* Availability */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center gap-2.5"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping [animation-iteration-count:3] absolute inline-flex h-full w-full rounded-full opacity-60"
              style={{ backgroundColor: "#22c55e" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: "#22c55e" }}
            />
          </span>
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "12px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Currently designing at{" "}
          <a
            href={profile.employerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover"
            style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            {profile.employer}
          </a>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "var(--font-dm-serif-display)",
            fontSize: "clamp(28px, 4vw, 42px)",
            lineHeight: 1.2,
            fontWeight: 400,
            color: "var(--text)",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {profile.headline}
        </motion.h1>

        {/* Intro */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "16px",
            lineHeight: 1.7,
            color: "var(--text-muted)",
            margin: 0,
          }}
        >
          I&apos;m Carl Thomas, a design leader at {profile.employer}. I&apos;ve spent my career turning complex technology into products people can understand, trust, and confidently use. Today, my focus is on how AI is transforming the way we build software.
          Based in the San Francisco Bay Area.
        </motion.p>

      </div>
      </div>
    </section>
  );
}
