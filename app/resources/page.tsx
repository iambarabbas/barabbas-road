import type { Metadata } from "next";
import { Eyebrow } from "@/components/core/Eyebrow";
import { PaperCard } from "@/components/resources/PaperCard";
import { BlogCard } from "@/components/resources/BlogCard";
import rawPosts from "@/data/posts.json";
import { FEATURED_BOOK } from "@/data/books";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SITE_URL = "https://barabbas.com";

// ── Recent posts helpers ──────────────────────────────────────────────────────

function decodeEntities(str: string): string {
  return str
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;/g, "\u2019")
    .replace(/&#8216;/g, "\u2018")
    .replace(/&#8220;/g, "\u201C")
    .replace(/&#8221;/g, "\u201D")
    .replace(/&#8211;/g, "\u2013")
    .replace(/&#8212;/g, "\u2014")
    .replace(/&nbsp;/g, " ");
}

function extractFirstImage(html: string): string {
  const match = html.match(/<img[^>]+src="([^"]+)"/);
  if (!match) return `${SITE_URL}/assets/og-default.jpg`;
  const src = match[1];
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

const RECENT_POSTS = (rawPosts as { slug: string; title: string; date: string; excerpt: string; content: string; category: string }[])
  .filter((p) => !/^genesis\s/i.test(p.title))
  .filter((p) => p.date)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3)
  .map((p) => ({
    href: `/${p.slug}/`,
    image: extractFirstImage(p.content),
    imageAlt: decodeEntities(p.title),
    date: formatDate(p.date),
    title: decodeEntities(p.title),
    excerpt: decodeEntities(p.excerpt || ""),
  }));

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Pastoral papers, theological studies, and position papers from Barabbas Road Church — exploring doctrine, Scripture, and everyday Christian living.",
  alternates: { canonical: "https://barabbas.com/resources/" },
  openGraph: {
    images: [{ url: "/assets/genesis-so-what-og.jpg", width: 1200, height: 630, alt: "Resources — Barabbas Road Church" }],
  },
};

type Paper = { title: string; description: string; file: string; type: "pdf" | "doc" };
type Section = { id: string; title: string; description: string; papers: Paper[] };

const SECTIONS: Section[] = [
  {
    id: "theology",
    title: "Theology",
    description: "Systematic theological papers exploring the core doctrines of salvation.",
    papers: [
      {
        title: "Justification: Declared Righteous or Not at All",
        description:
          "The doctrine of justification is the foundational article upon which the church stands or falls. An exposition of imputed righteousness, faith alone, and the finished verdict of the cross.",
        file: "justification.pdf",
        type: "pdf",
      },
      {
        title: "Sanctification: The Present Work of Salvation",
        description:
          "A study distinguishing justification, sanctification, and glorification — and correcting the false views of Rome, the Holiness movements, and antinomianism that collapse or deny them.",
        file: "sanctification.pdf",
        type: "pdf",
      },
      {
        title: "Regeneration and the Will",
        description:
          "Man's problem is not freedom of will — it's nature of will. An examination of why regeneration must precede faith, and why God's sovereign grace is the only hope for the dead sinner.",
        file: "regeneration-and-the-will.pdf",
        type: "pdf",
      },
      {
        title: "Union with Christ",
        description:
          "The doctrine of union with Christ is the center of salvation — not one doctrine among many. Every grace, every blessing, every hope exists only in Him. What union means for identity, suffering, and the Christian life.",
        file: "union-with-christ.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "biblical-studies",
    title: "Biblical Studies",
    description: "Exegetical papers and academic studies on specific biblical texts and themes.",
    papers: [
      {
        title: "Isaiah 6-7 in Context",
        description:
          "An exegetical seminary paper examining Isaiah chapters 6 and 7 in their literary and theological context — exploring the sovereignty of God, Isaiah's commissioning, and the Immanuel prophecy as a hinge point in redemptive history.",
        file: "isaiah-6-7-in-context.pdf",
        type: "pdf",
      },
      {
        title: "The Transfiguration of the Perfect Man",
        description:
          "A seminary thesis arguing that the Transfiguration was recorded not primarily to emphasize Christ's Divinity but His perfect humanity — the second Adam bearing God's image in perfect obedient submission to the Father.",
        file: "transfiguration-of-the-perfect-man.pdf",
        type: "pdf",
      },
      {
        title: "The Pre-Tribulation Army of Heaven",
        description:
          "A Master of Theology thesis examining the identity of the armies of Heaven in Revelation 19:14, arguing that this army includes the glorified Church and lending credibility to the pre-tribulational rapture position.",
        file: "pre-trib-army-of-heaven.pdf",
        type: "pdf",
      },
      {
        title: "Two Paradigms: Israel and the Church",
        description:
          "A case for maintaining the distinction between Israel and the Church — examining Isaiah 49, Jeremiah 31, Zechariah 12-14, Acts 1, Romans 9-11, and Revelation to show why God's faithfulness to Israel demands their distinction.",
        file: "two-paradigms-israel-and-church.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "church-and-scripture",
    title: "The Church & Scripture",
    description: "Papers on the authority and sufficiency of Scripture and the nature of the Church.",
    papers: [
      {
        title: "The Battle for Inerrancy",
        description:
          "An examination of the doctrine of biblical inerrancy — its theological foundations, the forces arrayed against it, and why the Church's faithfulness to Scripture is the defining battle of every generation.",
        file: "the-battle-for-inerrancy.doc",
        type: "doc",
      },
      {
        title: "All Scripture Is Given by Inspiration of God",
        description:
          "An exposition of 2 Timothy 3:16 and the doctrine of biblical inspiration — what it means that Scripture is 'God-breathed' and why this foundation is essential to everything the Church believes and does.",
        file: "all-scripture-is-inspired.doc",
        type: "doc",
      },
      {
        title: "The Seeker-Friendly Church of Me",
        description:
          "A pastoral critique of seeker-sensitive church models and consumer Christianity — what happens when the church shapes itself around the preferences of the culture rather than the Word of God.",
        file: "seeker-friendly-church.doc",
        type: "doc",
      },
      {
        title: "A Philosophy of Christian Education",
        description:
          "A working philosophy of Christian education rooted in the Great Commission — making disciple-making disciples through evangelism, Scripture, community, worship, and investment in others.",
        file: "philosophy-of-christian-education.pdf",
        type: "pdf",
      },
      {
        title: "Romans 1 and the Age of Secularism",
        description:
          "An analysis of Romans 1:18-32 through the cultural lens of Charles Taylor and Francis Schaeffer — tracing the arc from the Reformation through the Enlightenment to postmodern secularism, and what the Church must do in response.",
        file: "romans-1-age-of-secularism.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "pastoral",
    title: "Pastoral & Practical",
    description: "Papers on everyday Christian living, pastoral care, and spiritual growth.",
    papers: [
      {
        title: "Remarriage After Divorce",
        description:
          "What does Scripture actually teach about remarriage after divorce? A careful look at Jesus' words in Matthew 19, Paul's teaching in 1 Corinthians 7, and the relationship between genuine repentance and freedom from the marriage bond.",
        file: "remarriage-after-divorce.pdf",
        type: "pdf",
      },
      {
        title: "Theology of Suffering",
        description:
          "A biblical exploration of why God allows suffering, what Scripture teaches about pain and hardship, and how the gospel shapes a Christian's response to the darkest seasons of life.",
        file: "theology-of-suffering.doc",
        type: "doc",
      },
      {
        title: "Biblical Self-Image vs. Self",
        description:
          "What does the Bible say about self-image and identity? A pastoral examination of how union with Christ obliterates every competing identity the world assigns — and what it means to find yourself only in Him.",
        file: "biblical-self-image.doc",
        type: "doc",
      },
      {
        title: "How to Handle a Crisis with a Non-Believer",
        description:
          "Practical biblical guidance for walking alongside unbelieving friends or family members through a crisis — how to communicate truth with grace, avoid common pitfalls, and point people toward Christ.",
        file: "crisis-with-non-believer.doc",
        type: "doc",
      },
      {
        title: "The Four Stages of Biblical Sight",
        description:
          "A simple framework for how God trains us to see and understand Scripture — from unconscious incompetence to the unconscious competence where the Word begins to open itself and connections speak without effort.",
        file: "four-stages-of-biblical-sight.pdf",
        type: "pdf",
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ background: "var(--ink-900)", padding: "64px 0 56px" }}>
        <div className="brc-container">
          <Eyebrow color="var(--gold-400)" withRule>Pastoral Papers</Eyebrow>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "clamp(2.6rem,1.6rem+4vw,4.5rem)",
              margin: "16px 0 18px",
              lineHeight: 0.98,
            }}
          >
            Resources
          </h1>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: "18px", maxWidth: "52ch", lineHeight: 1.65, margin: 0 }}>
            Pastoral papers, theological studies, and position papers from the
            teaching ministry of Barabbas Road Church — for anyone who wants to
            go deeper in doctrine, Scripture, and everyday Christian living.
          </p>
        </div>
      </section>

      {/* ── Bible Reading Plans CTA ── */}
      <section style={{ background: "var(--gold-100)", padding: "40px 0" }}>
        <div
          className="brc-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-semicond)",
                fontWeight: 700,
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "var(--ink-900)",
                opacity: 0.6,
                margin: "0 0 6px",
              }}
            >
              Read Together
            </p>
            <h2
              style={{
                fontSize: "clamp(1.5rem,1rem+2vw,2rem)",
                margin: "0 0 6px",
                lineHeight: 1.05,
                color: "var(--ink-900)",
              }}
            >
              Bible Reading Plans
            </h2>
            <p style={{ fontSize: "16px", color: "var(--ink-900)", opacity: 0.7, margin: 0, lineHeight: 1.6 }}>
              Read the whole Bible, the Old Testament, or the New Testament in one year.
            </p>
          </div>
          <a
            href="/bible-reading-plan/"
            style={{
              display: "inline-block",
              background: "var(--ink-900)",
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "15px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            Choose a Plan
          </a>
        </div>
      </section>

      {/* ── Calendar CTA ── */}
      <section style={{ background: "var(--gold-400)", padding: "40px 0" }}>
        <div
          className="brc-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-semicond)",
                fontWeight: 700,
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "var(--ink-900)",
                opacity: 0.6,
                margin: "0 0 6px",
              }}
            >
              What&apos;s Coming Up
            </p>
            <h2
              style={{
                fontSize: "clamp(1.5rem,1rem+2vw,2rem)",
                margin: "0 0 6px",
                lineHeight: 1.05,
                color: "var(--ink-900)",
              }}
            >
              Church Calendar
            </h2>
            <p style={{ fontSize: "16px", color: "var(--ink-900)", opacity: 0.7, margin: 0, lineHeight: 1.6 }}>
              Services, classes, events, and everything happening at Barabbas Road — all in one place.
            </p>
          </div>
          <a
            href="/calendar/"
            style={{
              display: "inline-block",
              background: "var(--ink-900)",
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "15px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            View the Calendar
          </a>
        </div>
      </section>

      {/* ── BRC Knowledge CTA ── */}
      <section style={{ background: "var(--ink-900)", padding: "40px 0" }}>
        <div
          className="brc-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-semicond)",
                fontWeight: 700,
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "var(--gold-400)",
                margin: "0 0 6px",
              }}
            >
              New Study Tool
            </p>
            <h2
              style={{
                fontSize: "clamp(1.5rem,1rem+2vw,2rem)",
                margin: "0 0 6px",
                lineHeight: 1.05,
                color: "var(--white)",
              }}
            >
              BRC Knowledge
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,.7)", margin: 0, lineHeight: 1.6 }}>
              Ask a question and get answers drawn from our sermons, studies, and podcasts — with links to the source.
            </p>
          </div>
          <a
            href="/knowledge/"
            style={{
              display: "inline-block",
              background: "var(--gold-400)",
              color: "var(--ink-900)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "15px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            Try BRC Knowledge
          </a>
        </div>
      </section>

      {/* ── Featured Book (newest in data/books.ts) ── */}
      <section style={{ background: "var(--surface-page)", padding: "var(--section-y) 0", borderBottom: "1px solid var(--border-subtle)" }}>
        <div
          className="brc-container brc-welcome"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem,5vw,5rem)",
            alignItems: "center",
          }}
        >
          <div>
            <Eyebrow color="var(--gold-700)" withRule>New Book</Eyebrow>
            <h2
              style={{
                fontSize: "clamp(2rem,1.2rem+3vw,3.4rem)",
                margin: "16px 0 6px",
                lineHeight: 0.98,
                color: "var(--ink-900)",
              }}
            >
              {FEATURED_BOOK.title}
            </h2>
            <p
              style={{
                fontFamily: "var(--font-semicond)",
                fontWeight: 700,
                fontSize: "14px",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "var(--gold-700)",
                margin: "0 0 20px",
              }}
            >
              {FEATURED_BOOK.subtitle}
              {FEATURED_BOOK.series ? <><br />{FEATURED_BOOK.series}</> : null}
            </p>
            {FEATURED_BOOK.summary.map((para) => (
              <p key={para.slice(0, 24)} style={{ fontSize: "17px", lineHeight: 1.75, color: "var(--text-body)", marginBottom: "20px" }}>
                {para}
              </p>
            ))}
            {FEATURED_BOOK.audience && (
              <p style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "28px", lineHeight: 1.65 }}>
                {FEATURED_BOOK.audience}
              </p>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
              <a
                href={FEATURED_BOOK.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "var(--ink-900)",
                  color: "var(--white)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "15px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "14px 32px",
                  borderRadius: "var(--radius-sm)",
                  textDecoration: "none",
                }}
              >
                Buy on Amazon
              </a>
              <a
                href="/books"
                style={{
                  fontFamily: "var(--font-semicond)",
                  fontWeight: 700,
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--ink-900)",
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                See all our books →
              </a>
            </div>
          </div>

          {/* Book promo image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}${FEATURED_BOOK.image}`}
            alt={FEATURED_BOOK.imageAlt}
            style={{
              width: "100%",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-md)",
            }}
          />
        </div>
      </section>

      {/* ── From the Blog ── */}
      <section style={{ background: "var(--surface-page)", padding: "var(--section-y) 0", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="brc-container">
          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "36px" }}>
            <div style={{ maxWidth: "520px" }}>
              <Eyebrow color="var(--gold-700)" withRule>From the Blog</Eyebrow>
              <h2 style={{ fontSize: "clamp(1.8rem,1.2rem+2vw,2.4rem)", margin: "12px 0 10px", lineHeight: 1.05, color: "var(--ink-900)" }}>
                Recent Articles
              </h2>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Theology, culture, and the Christian life — written from inside a church that still believes the Bible has something to say about everything.
              </p>
            </div>
            <a
              href="/blog"
              style={{
                fontFamily: "var(--font-semicond)",
                fontWeight: 700,
                fontSize: "14px",
                textTransform: "uppercase",
                letterSpacing: ".07em",
                color: "var(--gold-700)",
                textDecoration: "none",
                whiteSpace: "nowrap",
                paddingBottom: "2px",
                borderBottom: "2px solid var(--gold-400)",
              }}
            >
              View All Posts →
            </a>
          </div>

          {/* Blog cards — top 3 most recent, auto-updated at build time */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px" }}>
            {RECENT_POSTS.map((post) => (
              <BlogCard key={post.href} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Sections ── */}
      {SECTIONS.map((section, si) => (
        <section
          key={section.id}
          style={{
            background: "var(--surface-card)",
            padding: "var(--section-y) 0",
          }}
        >
          <div className="brc-container">
            {/* Section header */}
            <div style={{ maxWidth: "600px", marginBottom: "36px" }}>
              <Eyebrow color="var(--gold-700)" withRule>{section.title}</Eyebrow>
              <h2
                style={{
                  fontSize: "clamp(1.8rem,1.2rem+2vw,2.4rem)",
                  margin: "12px 0 10px",
                  lineHeight: 1.05,
                }}
              >
                {section.title}
              </h2>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                {section.description}
              </p>
            </div>

            {/* Cards grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "24px",
              }}
            >
              {section.papers.map((paper, i) => (
                <PaperCard
                  key={paper.file}
                  number={String(i + 1).padStart(2, "0")}
                  title={paper.title}
                  description={paper.description}
                  file={paper.file}
                  type={paper.type}
                  base={BASE}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── Podcast CTA ── */}
      <section style={{ background: "var(--ink-900)", padding: "var(--section-y) 0" }}>
        <div className="brc-container" style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto" }}>
          <Eyebrow color="var(--gold-400)" withRule align="center">Also Worth Your Time</Eyebrow>
          <h2 style={{ color: "var(--white)", fontSize: "clamp(2rem,1.2rem+3vw,3rem)", margin: "16px 0 14px", lineHeight: 1 }}>
            A Lot of Words Podcast
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: "17px", marginBottom: "28px", lineHeight: 1.65 }}>
            Pastor Matt Smith and Brett Schoeneck answer real questions about faith, Scripture, theology, and everyday Christian living. New episodes every week.
          </p>
          <a
            href="https://www.youtube.com/@ALotofWordsPodcast/videos"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "var(--gold-400)",
              color: "var(--ink-900)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "15px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
            }}
          >
            Listen to the Podcast
          </a>
        </div>
      </section>
      {/* ── Swag Shop ── */}
      <section style={{ background: "var(--surface-page)", padding: "48px 0", borderTop: "1px solid var(--border-subtle)" }}>
        <div className="brc-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem", color: "var(--ink-900)", margin: "0 0 4px" }}>BRC Gear</p>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", margin: 0 }}>Rep the church — hats, shirts, and more in our online shop.</p>
          </div>
          <a
            href="https://www.markful.com/apparel-841107?CompanyId=604264&mcid=TH-100-08139"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "var(--ink-900)",
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "14px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "12px 28px",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            Visit the Swag Shop
          </a>
        </div>
      </section>
    </div>
  );
}
