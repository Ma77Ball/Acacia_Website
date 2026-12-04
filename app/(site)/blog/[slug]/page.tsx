import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "../../anim";
import { BLOG_POSTS, LabelLink, ContactCta } from "../../content";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  return {
    title: post
      ? `${post.title} · Blog · Acacia Faucett`
      : "Blog · Acacia Faucett",
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <div className="page-hero">
            <p className="eyebrow">
              {post.place} · {post.date}
            </p>
            <h1 className="page-title">{post.title}</h1>
          </div>
        </div>
      </section>

      <section className="band band--paper">
        <div className="band-inner">
          <Reveal>
            <article className="post-body">
              {post.body.map((para, i) => (
                <p key={i} className="prose">
                  {para}
                </p>
              ))}
              <div className="post-back">
                <LabelLink href="/blog">Back to the blog</LabelLink>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
