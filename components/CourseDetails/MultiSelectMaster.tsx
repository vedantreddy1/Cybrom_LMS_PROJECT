// "use client";

// interface MultiSelectMasterProps {
//   label: string;
//   options: any[];
//   value: string[];
//   onChange: (value: string[]) => void;
// }

// export default function MultiSelectMaster({
//   label,
//   options,
//   value,
//   onChange,
// }: MultiSelectMasterProps) {
//   const toggleValue = (id: string) => {
//     if (value.includes(id)) {
//       onChange(value.filter((item) => item !== id));
//     } else {
//       onChange([...value, id]);
//     }
//   };

//   return (
//     <div className="space-y-3">
//       <h3 className="font-semibold">{label}</h3>

//       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//         {options.map((item: any) => (
//           <label
//             key={item._id}
//             className="flex items-center gap-2 border rounded-lg p-3 cursor-pointer"
//           >
//             <input
//               type="checkbox"
//               checked={value.includes(item._id)}
//               onChange={() => toggleValue(item._id)}
//             />

//             <span>{item.name || item.title || item.role}</span>
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";

// interface MultiSelectMasterProps {
//   label: string;
//   options: any[];
//   value: string[];
//   onChange: (value: string[]) => void;
// }

interface MultiSelectMasterProps {
  label: string;
  options: any[];
  value: string[];
  onChange: (value: string[]) => void;

  createUrl?: string;
  onRefresh?: () => void;
}

export default function MultiSelectMaster({
  label,
  options,
  value,
  createUrl,
  onRefresh,
  onChange,
}: MultiSelectMasterProps) {
  const toggleValue = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((item) => item !== id));
    } else {
      onChange([...value, id]);
    }
  };
  const [search, setSearch] = useState("");
const filteredOptions = options.filter((item) =>
  String(item.name || item.title || item.role || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);
const singularMap: Record<string, string> = {
  Technologies: "Technology",
  Topics: "Topic",
  Tools: "Tool",
  Skills: "Skill",
  Careers: "Career",
  "Career Outcomes": "Career",
  Highlights: "Highlight",
  Projects: "Project",
};
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mt-16">
        <h3 className="text-lg font-semibold">{label}</h3>

        <div className="flex gap-2">
          {createUrl && (
            <button
              type="button"
              onClick={() => window.open(createUrl, "_blank")}
              className="
              px-3 py-1
              text-sm
              bg-orange-500
              text-white
              rounded-lg
            "
            >
              {/* + {label.endsWith("s") ? label.slice(0, -1) : label} */}+{" "}
              {singularMap[label] || label}
            </button>
          )}

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="
              px-3 py-1
              text-sm
              border
              rounded-lg
            "
            >
              ↻ Refresh
            </button>
          )}
        </div>
      </div>

      {/* Selected Chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {options
            .filter((item) => value.includes(item._id))
            .map((item) => (
              <div
                key={item._id}
                className="
                bg-orange-100
                text-orange-700
                px-3 py-1
                rounded-full
                text-sm
                flex items-center gap-2
              "
              >
                
                    {item.name || item.title || item.label || item.role}
                  
                <button type="button" onClick={() => toggleValue(item._id)}>
                  ×
                </button>
              </div>
            ))}
        </div>
      )}

      {/* Search */}
      <input
        type="text"
        placeholder={`Search ${label}...`}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg  px-3 py-2"
      />

      {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"> */}
      <div className="border rounded-xl max-h-72  overflow-y-auto">
        {filteredOptions.map((item) => {
          const selected = value.includes(item._id);

          return (
            <label
              key={item._id}
              className={`
        flex items-center gap-3 p-3  cursor-pointer
        border-b hover:bg-gray-50
        ${selected ? "bg-orange-50" : ""}
      `}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={() => toggleValue(item._id)}
              />

              {/* {item.icon && (
                <img src={item.icon} className="w-8 h-8 object-contain" />
              )} */}
              {item?.mediaAssetId?.fileUrl && (
                <img src={item?.mediaAssetId?.fileUrl } alt={item?.title} className="w-8 h-8 object-contain" />
              )}

              <div className="flex-1">
                <p className="font-medium">
                  {item.name || item.title || item.role}
                </p>

                {item.category && (
                  <p className="text-xs text-gray-500">{item.category}</p>
                )}
              </div>
            </label>
          );
        })}
        {/* {options.map((item: any) => {
          const selected = value.includes(item._id);

          return (
            <button
              type="button"
              key={item._id}
              onClick={() => toggleValue(item._id)}
              className={`
                relative rounded-2xl border p-4 text-left
                transition-all duration-200
                hover:shadow-lg hover:-translate-y-1
                ${
                  selected
                    ? "border-orange-500 bg-orange-50 shadow-md"
                    : "border-gray-200 bg-white"
                }
                `}
              style={{
                borderColor: selected ? item.color : undefined,
                backgroundColor:
                  selected && item.color ? `${item.color}15` : undefined,
              }}
            >
              {selected && (
                <div className="absolute top-2 right-2">
                  <Check
                    className="h-4 w-4"
                    style={{
                      color: item.color || "#f97316",
                    }}
                  />
                </div>
              )}

              <div className="flex flex-col items-center text-center gap-3">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor:
                      selected && item.color ? `${item.color}15` : undefined,
                  }}
                >
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="w-10 h-10 object-contain"
                    />
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-sm">
                    {item.name || item.title || item.role}
                  </h4>

                  {item.category && (
                    <p className="text-xs text-gray-500 mt-1">
                      {item.category}
                    </p>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1 rounded-b-2xl"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })} */}
      </div>
    </div>
  );
}
