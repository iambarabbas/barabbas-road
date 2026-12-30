"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/Icon";

// Hides itself for good at 5:30pm San Diego time on Christmas Eve 2026.
const HIDE_AFTER = new Date("2026-12-24T17:30:00-08:00").getTime();
const DIRECTIONS = "https://maps.app.goo.gl/dHWZsniVGf9q2o5R9";

export function ChristmasEveBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(Date.now() < HIDE_AFTER);
    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!show) return null;

  return (
    <section aria-label="Christmas Eve service" style={{ background: "var(--gold-400)", color: "var(--ink-900)" }}>
      <div
        className="brc-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "14px 32px",
          paddingBlock: "18px",
          textAlign: "center",
        }}
      >
        <div>
          <div className="brc-display" style={{ fontSize: "clamp(1.6rem, 1.3rem + 1.4vw, 2.2rem)" }}>
            Christmas Eve Service
          </div>
          <div style={{ fontSize: "17px", fontWeight: 600, marginTop: "4px", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "18px" }}>
            <span style={{ display: "inline-block" }}>Thursday, December 24 at 4:00pm</span>
            <span style={{ display: "inline-block" }}>7340 Miramar Rd, Suite 106, San Diego</span>
          </div>
        </div>
        <a
          href={DIRECTIONS}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--ink-900)",
            color: "var(--white)",
            padding: "13px 24px",
            borderRadius: "var(--radius-sm)",
            fontFamily: "var(--font-semicond)",
            fontWeight: 700,
            fontSize: "15px",
            lineHeight: 1,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <Icon name="mapPin" size={16} /> Get Directions
        </a>
      </div>
    </section>
  );
}
