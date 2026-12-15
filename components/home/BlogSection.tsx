import { Eyebrow } from "@/components/core/Eyebrow";
import { Button } from "@/components/core/Button";
import { Badge } from "@/components/core/Badge";
import { Card } from "@/components/core/Card";
import { Icon } from "@/components/Icon";
import Link from "next/link";

import postsData from "@/data/posts.json";

// Always show the three newest posts, so the home page never looks stale.
// (Genesis posts are skipped because they don't get their own page — see app/[slug]/page.tsx.)
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const FALLBACK_IMAGES = [
  `${BASE}/assets/og-default.jpg`,
  `${BASE}/assets/expository-preaching.jpg`,
  `${BASE}/assets/classes-hero.jpg`,
];

interface RawPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  content: string;
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const POSTS = (postsData as RawPost[])
  .filter((p) => p.date && !/^genesis\s/i.test(p.title))
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 3)
  .map((p, i) => {
    const firstImg = p.content.match(/<img[^>]+src="([^"]+)"/)?.[1];
    return {
      slug: p.slug,
      t: p.title,
      cat: p.category,
      date: formatDate(p.date),
      img: firstImg || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
      excerpt: p.excerpt,
    };
  });

export function BlogSection() {
  return (
    <section style={{ padding: "var(--section-y) 0", background: "var(--surface-page)" }}>
      <div className="brc-container">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "36px",
          }}
        >
          <div>
            <Eyebrow color="var(--gold-700)" withRule>From the Blog</Eyebrow>
            <h2 style={{ fontSize: "44px", margin: "14px 0 0", lineHeight: 1 }}>Articles &amp; Updates</h2>
          </div>
          <Link href="/blog">
            <Button variant="outline" iconRight={<Icon name="arrowRight" size={15} />}>
              Read the Blog
            </Button>
          </Link>
        </div>

        <div className="brc-blog-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {POSTS.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} style={{ textDecoration: "none", display: "flex" }}>
              <Card media={p.img} mediaHeight={190} interactive style={{ height: "100%", width: "100%" }}>
                <Badge tone="gold">{p.cat}</Badge>
                <h3 style={{ fontSize: "23px", margin: "2px 0 0", lineHeight: 1.12 }}>{p.t}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "15px", margin: 0 }}>{p.excerpt}</p>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    color: "var(--text-subtle)",
                    fontSize: "13px",
                  }}
                >
                  <span>{p.date}</span>
                  <span
                    style={{
                      color: "var(--text-accent)",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    Read <Icon name="arrowRight" size={14} />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
