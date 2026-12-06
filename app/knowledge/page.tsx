import type { Metadata } from "next";
import { Eyebrow } from "@/components/core/Eyebrow";

// The BRC Knowledge chatbot runs on its own server. It needs a sign-in
// (Google or email), and Google sign-in doesn't work inside an embedded
// frame, so this page opens the app in a new tab instead of embedding it.
const KNOWLEDGE_APP_URL = "https://knowledge-chatbot-990337798816.us-central1.run.app/";

export const metadata: Metadata = {
  title: "BRC Knowledge",
  description:
    "Ask questions and explore Barabbas Road Church's teaching — sermons, Bible studies, podcasts and written resources — with source-linked answers.",
  alternates: { canonical: "https://barabbas.com/knowledge/" },
  openGraph: {
    title: "BRC Knowledge | Barabbas Road Church",
    description:
      "Ask questions and explore Barabbas Road Church's teaching with source-linked answers.",
    url: "https://barabbas.com/knowledge/",
  },
};

const goldButton: React.CSSProperties = {
  display: "inline-block",
  background: "var(--gold-400)",
  color: "var(--ink-900)",
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fontSize: "15px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  padding: "16px 36px",
  borderRadius: "var(--radius-sm)",
  textDecoration: "none",
};

const steps = [
  {
    n: "1",
    title: "Ask a question",
    body: "Type a question about a passage, a topic, or a message you heard on Sunday.",
  },
  {
    n: "2",
    title: "Get a source-linked answer",
    body: "Answers draw on our sermons, Bible studies, podcasts and written resources.",
  },
  {
    n: "3",
    title: "Go to the source",
    body: "Follow the references to read or watch the original teaching for yourself.",
  },
];

const uses = [
  "Revisit a sermon you want to think through again",
  "Explore a Bible passage before your Life Group meets",
  "Compare what we've taught on a topic across messages",
];

export default function KnowledgePage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ background: "var(--ink-900)", padding: "72px 0 64px" }}>
        <div className="brc-container">
          <Eyebrow color="var(--gold-400)" withRule>Study Tool</Eyebrow>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "clamp(2.6rem,1.6rem+4vw,4.5rem)",
              margin: "16px 0 18px",
              lineHeight: 0.98,
            }}
          >
            BRC Knowledge
          </h1>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: "18px", maxWidth: "56ch", lineHeight: 1.65, margin: "0 0 32px" }}>
            Explore Barabbas Road Church&apos;s teaching through sermons, Bible studies, podcasts,
            and written resources. Ask a question, get a source-linked answer, and follow the
            references to read or watch the original teaching.
          </p>
          <a href={KNOWLEDGE_APP_URL} target="_blank" rel="noopener noreferrer" style={goldButton}>
            Open BRC Knowledge →
          </a>
          <p style={{ color: "rgba(255,255,255,.5)", fontSize: "14px", margin: "18px 0 0", lineHeight: 1.6 }}>
            Opens in a new tab. Sign in with Google or your BRC Knowledge email.
            New here? Choose <strong style={{ color: "rgba(255,255,255,.75)" }}>Request an invitation</strong> on the sign-in screen.
          </p>
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ background: "var(--surface-page)", padding: "var(--section-y) 0", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="brc-container">
          <Eyebrow color="var(--gold-700)" withRule>How It Works</Eyebrow>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "clamp(1.5rem,3vw,2.5rem)",
              marginTop: "28px",
            }}
          >
            {steps.map((s) => (
              <div key={s.n}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "40px",
                    color: "var(--gold-400)",
                    lineHeight: 1,
                    marginBottom: "12px",
                  }}
                >
                  {s.n}
                </div>
                <h3 style={{ fontSize: "22px", margin: "0 0 8px", color: "var(--ink-900)" }}>{s.title}</h3>
                <p style={{ fontSize: "16px", lineHeight: 1.7, color: "var(--text-body)", margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ways to use it ── */}
      <section style={{ background: "var(--surface-card)", padding: "var(--section-y) 0" }}>
        <div className="brc-container" style={{ maxWidth: "760px" }}>
          <Eyebrow color="var(--gold-700)" withRule>Ways to Use It</Eyebrow>
          <ul style={{ margin: "24px 0 28px", paddingLeft: "22px", fontSize: "18px", lineHeight: 1.8, color: "var(--text-body)" }}>
            {uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.65,
              color: "var(--text-muted)",
              borderLeft: "3px solid var(--gold-400)",
              paddingLeft: "16px",
              margin: "0 0 36px",
            }}
          >
            Answers are a study aid, not a replacement for Scripture or your pastors. Always check
            the sources, open your Bible, and bring your questions to your Life Group.
          </p>
          <a
            href={KNOWLEDGE_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...goldButton, background: "var(--ink-900)", color: "var(--white)" }}
          >
            Open BRC Knowledge →
          </a>
        </div>
      </section>
    </div>
  );
}
