import Image from "next/image";

interface TechnologyGridProps {
  technologies: any[];
}

export default function TechnologyGrid({ technologies }: TechnologyGridProps) {
  if (!technologies?.length) return null;

  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-5">Technologies You'll Learn</h3>

      {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> */}
      <div className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {technologies.map((tech: any) => (
          <div
            key={tech._id}
            className="
  relative
  rounded-2xl
  border
  bg-white
  p-5
  shadow-sm
  hover:shadow-xl
  transition-all
  hover:-translate-y-1
  text-center
"
            style={{
              borderColor: tech.color || "#e5e7eb",
            }}
          >
            <div className="flex justify-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  backgroundColor: tech.color ? `${tech.color}15` : "#f5f5f5",
                }}
              >
                {tech.icon && (
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    className="w-10 h-10 object-contain"
                  />
                )}
              </div>
            </div>

            <div className="mt-4 text-center">
              <h4 className="font-semibold">{tech.name}</h4>

              <span
                className="inline-block mt-2 text-xs px-2 py-1 rounded-full"
                style={{
                  backgroundColor: tech.color ? `${tech.color}15` : "#f3f4f6",
                  color: tech.color || "#6b7280",
                }}
              >
                {tech.category}
              </span>
            </div>
            <div
              className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
              style={{
                backgroundColor: tech.color,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
