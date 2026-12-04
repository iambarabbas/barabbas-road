import type { Metadata } from "next";
import { Eyebrow } from "@/components/core/Eyebrow";
import { BOOKS } from "@/data/books";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books by Pastor Matt Smith of Barabbas Road Church — including Genesis …So What? and Mere Membership.",
  alternates: { canonical: "https://barabbas.com/books/" },
  openGraph: {
    title: "Books | Barabbas Road Church",
    description: "Books by Pastor Matt Smith of Barabbas Road Church.",
    url: "https://barabbas.com/books/",
    images: [{ url: "/assets/genesis-so-what-og.jpg", width: 1200, height: 630, alt: "Genesis …So What? by Matthew P. Smith" }],
  },
};

const buyButton: React.CSSProperties = {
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
};

export default function BooksPage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ background: "var(--ink-900)", padding: "64px 0 56px" }}>
        <div className="brc-container">
          <Eyebrow color="var(--gold-400)" withRule>From Our Pastors</Eyebrow>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "clamp(2.6rem,1.6rem+4vw,4.5rem)",
              margin: "16px 0 18px",
              lineHeight: 0.98,
            }}
          >
            Books
          </h1>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: "18px", maxWidth: "52ch", lineHeight: 1.65, margin: 0 }}>
            Books written from the teaching ministry of Barabbas Road Church — for
            anyone who wants to go deeper in Scripture and the life of the church.
          </p>
        </div>
      </section>

      {/* ── Book list ── */}
      {BOOKS.map((book, i) => (
        <section
          key={book.slug}
          id={book.slug}
          style={{
            background: i % 2 === 0 ? "var(--surface-page)" : "var(--surface-card)",
            padding: "var(--section-y) 0",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div
            className="brc-container brc-welcome"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(2rem,5vw,5rem)",
              alignItems: "center",
            }}
          >
            <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <Eyebrow color="var(--gold-700)" withRule>{i === 0 ? "New Book" : book.author}</Eyebrow>
              <h2
                style={{
                  fontSize: "clamp(2rem,1.2rem+3vw,3.4rem)",
                  margin: "16px 0 6px",
                  lineHeight: 0.98,
                  color: "var(--ink-900)",
                }}
              >
                {book.title}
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
                {book.subtitle}
                {book.series ? <><br />{book.series}</> : null}
              </p>
              {book.description.map((block, j) =>
                typeof block === "string" ? (
                  <p key={j} style={{ fontSize: "17px", lineHeight: 1.75, color: "var(--text-body)", marginBottom: "20px" }}>
                    {block}
                  </p>
                ) : (
                  <div key={j} style={{ marginBottom: "20px" }}>
                    <p style={{ fontSize: "17px", lineHeight: 1.75, color: "var(--text-body)", margin: "0 0 8px" }}>{block.intro}</p>
                    <ul style={{ margin: 0, paddingLeft: "22px", fontSize: "16px", lineHeight: 1.7, color: "var(--text-body)" }}>
                      {block.items.map((item) => {
                        const k = item.indexOf(": ");
                        return (
                          <li key={item} style={{ marginBottom: "4px" }}>
                            {k > 0 && k < 20 ? <><strong>{item.slice(0, k)}:</strong>{item.slice(k + 1)}</> : item}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )
              )}
              {book.audience && !book.description.includes(book.audience) && (
                <p style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "28px", lineHeight: 1.65 }}>
                  {book.audience}
                </p>
              )}
              <a href={book.amazonUrl} target="_blank" rel="noopener noreferrer" style={buyButton}>
                Buy on Amazon
              </a>
            </div>

            <a href={book.amazonUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}${book.image}`}
                alt={book.imageAlt}
                style={{
                  width: "100%",
                  display: "block",
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "var(--shadow-md)",
                }}
              />
            </a>
          </div>
        </section>
      ))}
    </div>
  );
}
