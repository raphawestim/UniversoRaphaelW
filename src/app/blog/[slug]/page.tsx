import { blogPosts } from '@/data/blogPosts';
import { notFound } from 'next/navigation';

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return notFound();
  return <main className="container-prose py-14"><article><h1 className="font-serif text-4xl text-gold">{post.title}</h1><p className="text-sm text-silver/70 mt-2">{post.date} · {post.readTime}</p><div className="mt-6 space-y-4">{post.content.map((c)=><p key={c}>{c}</p>)}</div></article></main>;
}
