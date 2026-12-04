import React from "react";
import { Link } from "react-router-dom";
import PageLayout from "../layouts/PageLayout";
import { blogPosts } from "../data/blogData";
import useSEO from "../hooks/useSEO";

export default function Blog() {
  useSEO({
    title: "Blog",
    description:
      "Plain, practical notes from Creative Code Palette Studio on websites for small businesses: speed, design, content, and what actually works.",
    keywords: [
      "web design blog",
      "small business website tips",
      "website speed",
      "web design studio blog",
    ],
    canonicalPath: "/blog",
  });

  return (
    <PageLayout>
      <section className="section-padding">
        <div className="container-centered space-y-10">
          <div className="space-y-4 text-left">
            <h1 className="heading-md text-sage-dark">Blog</h1>
            <p className="text-lg leading-relaxed">
              Short, practical notes on websites for small businesses. No
              jargon, just the things we have learned building sites for
              real clients.
            </p>
          </div>

          <div className="space-y-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-sage-dark"
              >
                <Link to={`/blog/${post.slug}`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full rounded-xl"
                    loading="lazy"
                  />
                </Link>
                <p className="text-sm text-sage">{post.dateLabel}</p>
                <h2 className="text-2xl font-bold text-sage-dark">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="hover:text-lavender"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-lg leading-relaxed">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 font-medium text-sage-dark hover:text-lavender"
                >
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
