export const metadata = { title: "About | Ayush" };

export default function About() {
  return (
    <section className="prose prose-gray max-w-none">
      <h1>About Me</h1>
      <p>I’m a developer who enjoys building clean, fast UIs.</p>
      <h2>Skills</h2>
      <ul>
        <li>Next.js, React, TypeScript</li>
        <li>Node.js, REST APIs</li>
        <li>Tailwind CSS</li>
      </ul>
    </section>
  );
}
