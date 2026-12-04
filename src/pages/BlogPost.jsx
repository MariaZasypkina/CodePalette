import React from "react";
import { Link, useParams } from "react-router-dom";
import PageLayout from "../layouts/PageLayout";
import { blogPosts, getPostBySlug } from "../data/blogData";
import useSEO from "../hooks/useSEO";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  useSEO({
    title: post ? post.title : "Blog",
    description: post
      ? post.excerpt
      : "Plain, practical notes from Creative Code Palette Studio on websites for small businesses.",
    keywords: [
      "web design blog",
      "small business website tips",
      "web design studio blog",
    ],
    ogImage: post ? `https://ccpalette.com${post.image}` : undefined,
    canonicalPath: `/blog/${slug}`,
  });

  if (!post) {
    return (
      <PageLayout showBackLink={false}>
        <section className="section-padding">
          <div className="container-centered space-y-6">
            <h1 className="heading-md text-sage-dark">
              This article does not exist yet
            </h1>
            <p className="text-lg leading-relaxed">
              It may have moved, or the link has a typo.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-medium text-sage-dark hover:text-lavender"
            >
              <span aria-hidden="true">←</span> All articles
            </Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const index = blogPosts.findIndex((item) => item.slug === slug);
  const newer = index > 0 ? blogPosts[index - 1] : null;
  const older =
    index >= 0 && index < blogPosts.length - 1
      ? blogPosts[index + 1]
      : null;

  return (
    <PageLayout showBackLink={false}>
      <section className="section-padding">
        <div className="container-centered space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-medium text-sage-dark hover:text-lavender"
          >
            <span aria-hidden="true">←</span> All articles
          </Link>

          <div className="space-y-4">
            <p className="text-sm text-sage">{post.dateLabel}</p>
            <h1 className="heading-md text-sage-dark">{post.title}</h1>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-2xl"
          />

          <div className="space-y-6">
            {post.body.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-sage-dark">
            <h2 className="text-2xl font-bold text-sage-dark">
              Want a website like this?
            </h2>
            <p className="text-lg leading-relaxed">
              Tell us about your business, and we will tell you honestly
              what would help.
            </p>
            <Link to="/contact" className="btn-primary inline-block">
              Get in touch
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4">
            {older ? (
              <Link
                to={`/blog/${older.slug}`}
                className="font-medium text-sage-dark hover:text-lavender"
              >
                ← Older: {older.title}
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link
                to={`/blog/${newer.slug}`}
                className="font-medium text-sage-dark hover:text-lavender sm:text-right"
              >
                Newer: {newer.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
