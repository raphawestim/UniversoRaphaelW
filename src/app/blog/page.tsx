import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';
export default function BlogPage(){return <main className="container-prose py-14"><h1 className="font-serif text-4xl text-gold">Crônicas da criação</h1><div className="mt-8 space-y-4">{blogPosts.map(p=><article key={p.slug} className="card p-5"><h2 className="font-serif text-2xl"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p className="text-sm text-silver/70">{p.date} · {p.readTime}</p><p className="mt-2">{p.description}</p></article>)}</div></main>}
