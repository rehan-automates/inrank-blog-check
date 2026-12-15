import Link from "next/link";

export const metadata = { title: "Coffee Brewing Notes and Guides | Harbor Lane Coffee", description: "Explore coffee brewing guides, bean storage advice, roast comparisons, cold brew instructions, and espresso basics.", alternates: { canonical: "https://rehan-automates.github.io/inrank-blog-check/" } };
import { getAllPosts } from "@/lib/api";

export default function Index() {
  const posts = getAllPosts();
  return (
    <>
      <h1>Brewing notes from the roastery</h1>
      <p>Short, practical guides to buying, storing and brewing coffee at home, written by the people who roast it.</p>
      <section className="post-list">
        {posts.map((post) => (
          <article key={post.slug}>
            <h2>
              <Link href={`/posts/${post.slug}/`}>{post.title}</Link>
            </h2>
            <p className="date">{post.date}</p>
            {post.excerpt && <p>{post.excerpt}</p>}
          </article>
        ))}
      </section>
    </>
  );
}
