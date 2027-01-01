import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/core/Eyebrow";
import { Button } from "@/components/core/Button";
import { YouthEvents } from "./YouthEvents";
import { YouthJotform } from "./YouthJotform";

export const metadata: Metadata = {
  title: "Youth",
  description:
    "Youth ministry at Barabbas Road Church. Youth Connect helps students ages 12–17 develop a biblical worldview, grow in their walk with Christ, and build meaningful friendships.",
  alternates: { canonical: "https://barabbas.com/youth/" },
  openGraph: {
    images: [{ url: "/assets/youth-bible-study.jpg", width: 1200, height: 630, alt: "Youth Ministry at Barabbas Road Church — San Diego" }],
  },
};

export default function YouthPage() {
  return (
    <div>
      {/* ── Hero — full-bleed photo ── */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "clamp(480px, 55vw, 680px)",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Background photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/youth-bible-study.jpg`}
          alt="Youth Bible study at Barabbas Road Church"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
          }}
        />
        {/* Dark gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(13,27,42,0.92) 0%, rgba(13,27,42,0.70) 50%, rgba(13,27,42,0.30) 100%)",
          }}
        />
        {/* Content */}
        <div
          className="brc-container"
          style={{ position: "relative", zIndex: 1, padding: "80px 0" }}
        >
          <Eyebrow color="var(--gold-400)" withRule>Youth Ministry</Eyebrow>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "clamp(2.6rem,1.6rem+4vw,4.5rem)",
              margin: "16px 0 14px",
              lineHeight: 0.98,
            }}
          >
            Youth
          </h1>
          <p style={{ color: "rgba(255,255,255,.72)", fontSize: "18px", maxWidth: "52ch", lineHeight: 1.65 }}>
            Our goal is to equip students to think biblically about the world
            around them, build lasting friendships rooted in Christ, and develop
            a faith that stands firm in every season of life.
          </p>
        </div>
      </section>

      {/* ── Youth Connect ── */}
      <section style={{ padding: "var(--section-y) 0", background: "var(--surface-page)" }}>
        <div
          className="brc-container brc-welcome"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,5vw,5rem)", alignItems: "start" }}
        >
          {/* Info card */}
          <div style={{ background: "var(--ink-900)", borderRadius: "var(--radius-lg)", padding: "40px", color: "var(--white)" }}>
            <Eyebrow color="var(--gold-400)" withRule>Ages 12–17 | Twice a Month</Eyebrow>
            <h2 style={{ color: "var(--white)", fontSize: "clamp(1.8rem,1.2rem+2vw,2.6rem)", margin: "16px 0 28px", lineHeight: 1 }}>Youth Connect</h2>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <a href="#events"><Button variant="primary" size="lg">Upcoming Events</Button></a>
              <a href="#signup"><Button variant="outline-light" size="lg">Get Updates</Button></a>
            </div>
          </div>

          {/* Description */}
          <div style={{ paddingTop: "8px", display: "flex", flexDirection: "column", gap: "20px", fontSize: "17px", lineHeight: 1.75, color: "var(--text-body)" }}>
            <p style={{ margin: 0 }}>
              Youth Connect exists to help students develop a biblical worldview, grow in their walk with Christ, and build meaningful friendships with other believers.
            </p>
            <p style={{ margin: 0 }}>
              Each month, our guys and girls meet separately during the week for fellowship and discussion centered on Scripture and its application to their everyday lives. We also bring everyone together for a group event, giving our youth opportunities to spend time together through activities such as bowling, beach days, hiking, roller skating and game nights.
            </p>
            <p style={{ margin: 0 }}>
              View our upcoming events and subscribe to our Youth Connect email list to stay up to date with dates, locations and details.
            </p>
          </div>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section id="events" style={{ padding: "var(--section-y) 0", background: "var(--surface-card)", scrollMarginTop: "80px" }}>
        <div className="brc-container">
          <Eyebrow color="var(--gold-700)" withRule>Calendar</Eyebrow>
          <h2 style={{ fontSize: "clamp(2rem,1.4rem+2vw,2.8rem)", margin: "16px 0 28px", lineHeight: 1 }}>Upcoming Events</h2>
          <YouthEvents />
        </div>
      </section>

      {/* ── Email Signup ── */}
      <section id="signup" style={{ background: "var(--ink-900)", padding: "var(--section-y) 0", scrollMarginTop: "80px" }}>
        <div
          className="brc-container brc-welcome"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem,5vw,5rem)",
            alignItems: "center",
          }}
        >
          {/* Left: text */}
          <div>
            <Eyebrow color="var(--gold-400)" withRule>Stay Connected</Eyebrow>
            <h2 style={{ color: "var(--white)", fontSize: "clamp(2rem,1.4rem+2.5vw,3rem)", margin: "18px 0 20px", lineHeight: 1 }}>
              Sign Up for Youth Connect Updates
            </h2>
            <p style={{ color: "rgba(255,255,255,.65)", fontSize: "17px", lineHeight: 1.7, margin: 0 }}>
              Enter your name and email address to join the Youth Connect mailing list and stay up to date with dates, locations and details.
            </p>
          </div>
          {/* Right: form */}
          <div>
            <YouthJotform />
          </div>
        </div>
      </section>

      {/* ── Pastor Trace ── */}
      <section style={{ padding: "var(--section-y) 0", background: "var(--surface-card)" }}>
        <div
          className="brc-container brc-welcome"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,5vw,5rem)", alignItems: "start" }}
        >
          <div>
            <Eyebrow color="var(--gold-700)" withRule>Family Pastor</Eyebrow>
            <h2 style={{ fontSize: "clamp(2rem,1.4rem+2vw,2.8rem)", margin: "16px 0 20px", lineHeight: 1 }}>Trace Trebilco</h2>
            <p style={{ fontSize: "17px", lineHeight: 1.75, color: "var(--text-body)", marginBottom: "20px" }}>
              Trace is originally from Chicago. Him and his wife, Jordan, moved to San Diego for a relocation for work, but ended up staying in SD for the church. He has served in the Children&apos;s Ministry since 2016. Trace has a heart for evangelism and discipleship within the church and specifically with families. Trace has four young children, Wyatt, Charlotte, Wesley and Elliot. He enjoys cars, reading, hiking, and surfing.
            </p>
            <a href="mailto:trace@barabbas.com" style={{ fontFamily: "var(--font-semicond)", fontWeight: 700, fontSize: "14px", textTransform: "uppercase", letterSpacing: ".06em", color: "var(--gold-700)", textDecoration: "none" }}>
              trace@barabbas.com
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/trebilco-family.jpg`}
            alt="Trace Trebilco and family"
            style={{ width: "100%", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", aspectRatio: "4/3", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "var(--ink-900)", padding: "var(--section-y) 0" }}>
        <div className="brc-container" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Eyebrow color="var(--gold-400)" align="center" withRule>Get Involved</Eyebrow>
          <h2 style={{ color: "var(--white)", fontSize: "clamp(2.2rem,1.4rem+3vw,3.4rem)", margin: "18px 0 16px", lineHeight: 1 }}>
            Questions About Youth?
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: "18px", maxWidth: "44ch", marginBottom: "28px", lineHeight: 1.6 }}>
            Reach out to Pastor Trace directly or contact the church and we&apos;ll connect you.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="mailto:trace@barabbas.com"><Button variant="primary" size="lg">Email Pastor Trace</Button></a>
            <Link href="/contact"><Button variant="outline-light" size="lg">Contact the Church</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
