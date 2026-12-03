import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { SITE_URL, site } from "@/app/data/site";
import { formatDate, getAllPosts, getPost } from "@/app/lib/blog";
import { SubpageShell } from "@/app/components/layout/SubpageShell";
import { Tags } from "@/app/components/home/Card";
import { JsonLd, personId } from "@/app/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, authors: [site.name], tags: post.tags },
    twitter: { title: post.title, description: post.description },
  };
}

const components = {
  a: ({ href = "", ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} target="_blank" rel="noopener noreferrer" {...props} />,
};

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          author: { "@id": personId, name: site.name, url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
          keywords: post.tags.join(", "),
        }}
      />
      <SubpageShell
        title={post.title}
        back={{ href: "/blog", label: "All Writing" }}
        width="max-w-screen-md"
        intro={
          <>
            <p className="text-lg">{post.description}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-fg-subtle">
              {formatDate(post.date)} · {post.readingTime}
            </p>
            <Tags items={post.tags} label="Topics" />
          </>
        }
      >
        <article className="prose prose-invert max-w-none border-t border-rule pt-10 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-fg prose-p:text-fg-muted prose-a:font-medium prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-fg prose-li:text-fg-muted prose-li:marker:text-accent prose-code:font-mono prose-code:text-accent-strong prose-blockquote:border-l-accent prose-blockquote:text-fg prose-hr:border-rule">
          <MDXRemote source={post.content} components={components} />
        </article>
      </SubpageShell>
    </>
  );
}
