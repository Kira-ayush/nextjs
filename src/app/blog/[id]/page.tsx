type Post = { id: number; title: string; body: string };

// Fetch single post by id
async function getPost(id: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 }, // ISR: revalidate every 60s
  });
  if (!res.ok) throw new Error("Failed to fetch post");
  return res.json();
}

// Dynamic route component
export default async function BlogPost({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  return (
    <article className="prose prose-gray max-w-none">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

// For SEO metadata
export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  return {
    title: `${post.title} | Blog`,
    description: post.body.slice(0, 100),
  };
}
