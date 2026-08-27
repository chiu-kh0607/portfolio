import { posts } from "@/data/posts.json";
export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  body: readonly string[];
};

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
