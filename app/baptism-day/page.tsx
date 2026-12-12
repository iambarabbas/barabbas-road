import type { Metadata } from "next";
import { Eyebrow } from "@/components/core/Eyebrow";

export const metadata: Metadata = {
  title: "Baptism Day | Barabbas Road Church",
  description:
    "Everything you need to know for baptism day at Barabbas Road Church — what to wear, where to sit, and how the morning unfolds.",
  alternates: { canonical: "https://barabbas.com/baptism-day/" },
};

type Step = { time: string; text: string };

const TIMELINE: Step[] = [
  {
    time: "9:45 AM",
    text: "Meet Pastor Brett or Trace at the baptismal at the front of the sanctuary. During the baptism you will be asked, “Who is Jesus to you?” Your answer: “My Lord and Savior.”",
  },
  {
    time: "11:05 AM",
    text: "Leave the sanctuary to change into your baptism clothes. Bring a bag for your church clothes so you can change back afterwards. You can return to your seat after you've changed.",
  },
  {
    time: "End of sermon",
    text: "When Matt begins to pray at the end of his message, walk up to the baptismal at the front of the church. The pastor doing the baptism will meet you there.",
  },
  {
    time: "After the baptism",
    text: "The pastor will pray over you. Then you're free to dry off and change back into your church clothes — the upstairs bathrooms are recommended. Staying in your wet clothes is perfectly fine too.",
  },
  {
    time: "After you've changed",
    text: "Head to the coffee and donut area so friends and family can greet you. This isn't required, but it means a lot to the church — it's a chance for the congregation to celebrate with you.",
  },
];

export default function BaptismDayPage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ background: "var(--ink-900)", padding: "64px 0 56px" }}>
        <div className="brc-container" style={{ maxWidth: "680px" }}>
          <Eyebrow color="var(--gold-400)" withRule>Next Steps</Eyebrow>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "clamp(2.6rem,1.6rem+4vw,4.5rem)",
              margin: "16px 0 14px",
              lineHeight: 0.98,
            }}
          >
            Baptism Day
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,.65)",
              fontSize: "18px",
              maxWidth: "52ch",
              lineHeight: 1.65,
            }}
          >
            Here&apos;s everything you need to know for the morning of your
            baptism — what to wear, where to sit, and how the day unfolds.
          </p>
        </div>
      </section>

      {/* ── What to Bring / Wear ── */}
      <section style={{ padding: "var(--section-y) 0", background: "var(--surface-page)" }}>
        <div
          className="brc-container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {/* Clothing */}
          <div
            style={{
              background: "var(--ink-900)",
              borderRadius: "var(--radius-lg)",
              padding: "36px 32px",
              color: "var(--white)",
            }}
          >
            <Eyebrow color="var(--gold-400)" withRule>What to Wear</Eyebrow>
            <p
              style={{
                color: "rgba(255,255,255,.75)",
                fontSize: "17px",
                lineHeight: 1.75,
                marginTop: "16px",
                marginBottom: 0,
              }}
            >
              Wear <strong style={{ color: "var(--white)" }}>black or dark-colored</strong> swim
              trunks, shorts, or pants — and a{" "}
              <strong style={{ color: "var(--white)" }}>black or dark-colored shirt</strong> on top.
              Flip flops are also recommended. Towels and a tote bag will be provided.
            </p>
          </div>

          {/* Water temp */}
          <div
            style={{
              background: "var(--surface-card)",
              borderRadius: "var(--radius-lg)",
              padding: "36px 32px",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Eyebrow color="var(--gold-700)" withRule>Heads Up</Eyebrow>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.75,
                color: "var(--text-body)",
                marginTop: "16px",
                marginBottom: 0,
              }}
            >
              The water is usually cold — just so you&apos;re not caught off guard.
              Everything else happens fast, and the moment is absolutely worth it.
            </p>
          </div>

          {/* Seating */}
          <div
            style={{
              background: "var(--surface-card)",
              borderRadius: "var(--radius-lg)",
              padding: "36px 32px",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Eyebrow color="var(--gold-700)" withRule>Where to Sit</Eyebrow>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.75,
                color: "var(--text-body)",
                marginTop: "16px",
                marginBottom: 0,
              }}
            >
              Aim for the <strong>front-right section</strong> of the sanctuary (when facing the pulpit) — it&apos;s the section just before the doors to the coffee and donut area.
              This is also the best spot for family and friends who want to take photos or video.
              Anywhere in the front-middle or front-right works great. They are more than welcome
              to take as many photos and videos as they&apos;d like.
            </p>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section style={{ padding: "var(--section-y) 0", background: "var(--surface-card)" }}>
        <div className="brc-container" style={{ maxWidth: "720px" }}>
          <div style={{ marginBottom: "44px" }}>
            <Eyebrow color="var(--gold-700)" withRule>How the Morning Unfolds</Eyebrow>
            <h2
              style={{
                fontSize: "clamp(2rem,1.4rem+2vw,2.8rem)",
                margin: "16px 0 0",
                lineHeight: 1,
              }}
            >
              Your Baptism Day Timeline
            </h2>
          </div>

          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0" }}>
            {TIMELINE.map((step, i) => (
              <li
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  gap: "0 24px",
                  position: "relative",
                }}
              >
                {/* Time label */}
                <div
                  style={{
                    paddingTop: "4px",
                    paddingBottom: "36px",
                    textAlign: "right",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-semicond)",
                      fontWeight: 700,
                      fontSize: "13px",
                      textTransform: "uppercase",
                      letterSpacing: ".07em",
                      color: "var(--gold-700)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {step.time}
                  </span>
                </div>

                {/* Dot + line + content */}
                <div style={{ display: "flex", gap: "16px" }}>
                  {/* Dot + vertical line */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        background: "var(--gold-400)",
                        flexShrink: 0,
                        marginTop: "4px",
                      }}
                    />
                    {i < TIMELINE.length - 1 && (
                      <div
                        style={{
                          width: "2px",
                          flex: 1,
                          background: "var(--border-subtle)",
                          marginTop: "6px",
                        }}
                      />
                    )}
                  </div>

                  {/* Text */}
                  <p
                    style={{
                      fontSize: "17px",
                      lineHeight: 1.75,
                      color: "var(--text-body)",
                      margin: "0 0 36px",
                      paddingTop: "1px",
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Questions CTA ── */}
      <section style={{ background: "var(--gold-400)", padding: "var(--section-y) 0" }}>
        <div
          className="brc-container"
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Eyebrow color="var(--ink-700)" align="center" withRule>Questions?</Eyebrow>
          <h2
            style={{
              fontSize: "clamp(2.2rem,1.4rem+3vw,3.4rem)",
              margin: "18px 0 16px",
              lineHeight: 1,
              color: "var(--ink-900)",
            }}
          >
            We&apos;re Here to Help
          </h2>
          <p
            style={{
              color: "var(--ink-700)",
              fontSize: "18px",
              maxWidth: "44ch",
              marginBottom: "0",
              lineHeight: 1.6,
            }}
          >
            If you have any questions before the morning of your baptism, don&apos;t
            hesitate to reach out. We want this day to be a joy for you.
          </p>
        </div>
      </section>
    </div>
  );
}
