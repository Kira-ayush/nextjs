import Link from "next/link";

type Post = { id: number; title: string };

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10", {
    next: { revalidate: 60 }, // ISR: revalidate every 60s
  });
  return res.json();
}

export const metadata = { title: "Blog | Ayush" };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Blog</h1>
      <ul className="space-y-3">
        {posts.map(p => (
          <li key={p.id} className="rounded border bg-white p-4 hover:shadow-sm">
            <Link href={`/blog/${p.id}`} className="font-medium hover:underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
