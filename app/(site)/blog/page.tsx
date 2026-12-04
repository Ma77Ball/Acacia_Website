import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "../anim";
import { PageHero } from "../content";
import { getAllPosts } from "./posts";

export const metadata: Metadata = {
  title: "Blog · Acacia Faucett",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <PageHero
            eyebrow="Writing & travel"
            title="Blog"
            sub="Stories from the road and reflections on culture, care, and curiosity. A work in progress."
          />
        </div>
      </section>

      <section className="band band--paper">
        <div className="band-inner">
          <Reveal>
            <div className="blog-grid">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="blog-card"
                >
                  <p className="blog-card-meta">
                    {p.place && <span className="blog-card-place">{p.place}</span>}
                    {p.dateLabel && (
                      <span className="blog-card-date">{p.dateLabel}</span>
                    )}
                  </p>
                  <h2 className="blog-card-title">{p.title}</h2>
                  <p className="blog-card-excerpt">{p.excerpt}</p>
                  <span className="blog-card-more">Read more →</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
