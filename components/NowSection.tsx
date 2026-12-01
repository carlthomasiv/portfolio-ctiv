"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function NowSection() {
  return (
    <section className="w-full px-6 md:px-12 pb-24">
      <div className="max-w-5xl mx-auto" style={{ borderTop: "1px solid var(--border)", paddingTop: "40px" }}>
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
            marginBottom: "16px",
          }}
        >
          Now
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "var(--text-muted)",
            margin: "0 0 20px",
          }}
        >
          Right now, I&apos;m thinking about what happens to the software development lifecycle when AI becomes an active participant in it.
          We&apos;re entering a period where building software is becoming fundamentally different. I&apos;m interested in how design can help developers and organizations navigate that shift, while preserving the understanding and control that good engineering depends on.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.4 }}
        >
          <Link
            href="/thinking"
            className="link-hover"
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "12px",
              letterSpacing: "0.06em",
              textDecoration: "none",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "1px",
              lineHeight: 1,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            More on this
            <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
