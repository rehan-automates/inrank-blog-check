import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/api";
import markdownToHtml from "@/lib/markdownToHtml";
import { SITE_NAME, asset } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return notFound();
  const content = await markdownToHtml(post.content || "");
  return (
    <article>
      <h1>{post.title}</h1>
      <p className="date">
        {post.date} by {post.author.name}
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cover" src={asset(post.coverImage)} alt={`Cover image for ${post.title}`} width="800" height="450" />
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.excerpt,
    alternates: {
      canonical: `https://rehan-automates.github.io/inrank-blog-check/posts/${slug}/`,
    },
  };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}
