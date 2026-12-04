import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "../../anim";
import { LabelLink } from "../../content";
import { getAllSlugs, getPost } from "../posts";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  return {
    title: post
      ? `${post.title} · Blog · Acacia Faucett`
      : "Blog · Acacia Faucett",
    description: post?.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const meta = [post.place, post.dateLabel].filter(Boolean).join(" · ");

  return (
    <>
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <header className={`post-hero${post.image ? " post-hero--media" : ""}`}>
            <div className="post-hero-text">
              {meta && <p className="eyebrow">{meta}</p>}
              <h1 className="page-title">{post.title}</h1>
            </div>
            {post.image && (
              <div className="post-hero-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.imageAlt || post.title} />
              </div>
            )}
          </header>
        </div>
      </section>

      <section className="band band--paper">
        <div className="band-inner">
          <Reveal>
            <article className="post-body">
              <div
                className="post-prose"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
              <div className="post-back">
                <LabelLink href="/blog">Back to the blog</LabelLink>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
