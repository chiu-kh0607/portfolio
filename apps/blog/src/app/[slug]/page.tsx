import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/data/posts";
import { posts } from "@/data/posts.json";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="post">
      <Link className="back-link" href="/">
        ← 記事一覧
      </Link>
      <time dateTime={post.publishedAt}>{post.publishedAt}</time>
      <h1>{post.title}</h1>
      <p className="lead">{post.description}</p>
      <div className="post-body">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
