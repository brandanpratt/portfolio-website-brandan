import type { Metadata } from "next";
import { getAllPosts } from "../lib/blog";
import { CtaBand, PostCard } from "../components/cards";
import { PageHeader, Serif } from "../components/ui/Section";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on software development, web architecture, and practical AI from Brandan Pratt.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title={<>Notes on <Serif>building software.</Serif></>}
        intro="Practical notes on web engineering, shipping faster, and using AI tools without the hype."
      />
      <section className="container-page">
        <div className="border-b border-line">
          {posts.map((p, i) => <PostCard key={p.slug} post={p} index={i} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
