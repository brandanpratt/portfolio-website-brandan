import type { Metadata } from "next";
import { getAllPosts } from "../lib/blog";
import { SubpageShell } from "../components/layout/SubpageShell";
import { Card, CardList } from "../components/home/Card";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on software development, web architecture, and practical AI from Brandan Pratt.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <SubpageShell
      title="Writing"
      width="max-w-screen-md"
      intro="Practical notes on web engineering, shipping faster, and using AI tools without the hype."
    >
      <CardList>
        {posts.map((post) => (
          <Card
            key={post.slug}
            aside={new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
            title={post.title}
            href={`/blog/${post.slug}`}
            subtitle={<span className="text-xs">{post.readingTime}</span>}
            tags={post.tags}
          >
            <p>{post.description}</p>
          </Card>
        ))}
      </CardList>
    </SubpageShell>
  );
}
