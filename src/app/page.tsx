import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div>
        <h1 className="text-4xl font-bold">Hi, I’m Ayush 👋</h1>
        <p className="mt-4 text-gray-600">
          I build web apps with Next.js, TypeScript and Tailwind.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/projects" className="rounded bg-gray-900 px-4 py-2 text-white">View Projects</Link>
          <Link href="/blog" className="rounded border px-4 py-2">Read Blog</Link>
        </div>
      </div>

      <div className="relative aspect-square w-full max-w-md">
        <Image
          src="/hero.jpg" // put a file in /public
          alt="Hero"
          fill
          className="rounded-2xl object-cover shadow"
          priority
        />
      </div>
    </section>
  );
}
