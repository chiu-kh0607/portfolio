import Link from "next/link";
import { posts } from "@/data/posts.json";

export default function BlogHome() {
  return (
    <section>
      <p className="eyebrow">BLOG</p>
      <h1>書いたもの</h1>
      <p className="lead">技術、ものづくり、日々の学びを短く記録します。</p>
      <div className="post-list">
        {posts.map((post) => (
          <article className="post-card" key={post.slug}>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <h2>
              <Link href={`/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
