import Link from "next/link";

const masters = [
  {
    title: "Technologies",
    href: "/admin/masters/technologies",
  },
  {
    title: "Tools",
    href: "/admin/masters/tools",
  },
  {
    title: "Skills",
    href: "/admin/masters/skills",
  },
  {
    title: "Careers",
    href: "/admin/masters/careers",
  },
  {
    title: "Highlights",
    href: "/admin/masters/highlights",
  },
  {
    title: "Projects",
    href: "/admin/masters/projects",
  },
];

export default function MastersPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Masters</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {masters.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="rounded-xl border bg-white p-6 shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
