type Project = { slug: string; title: string; desc: string; tech: string[] };

const projects: Project[] = [
  { slug: "flexiride", title: "FlexiRide", desc: "Vehicle rental platform.", tech: ["PHP","MySQL","Bootstrap"] },
  { slug: "hungerhub", title: "HungerHub", desc: "Food ordering system.", tech: ["PHP","MySQL","Bootstrap"] },
];

export const metadata = { title: "Projects | Ayush" };

export default function Projects() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map(p => (
          <li key={p.slug} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-gray-600">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map(t => <span key={t} className="rounded bg-gray-100 px-2 py-1 text-xs">{t}</span>)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
