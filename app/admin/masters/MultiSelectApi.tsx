"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface MultiSelectApiProps {
  endpoint: string;

  value: string[];

  onChange: (ids: string[]) => void;

  labelKey?: string;
  valueKey?: string;
}

export default function MultiSelectApi({
  endpoint,
  value = [],
  onChange,
  labelKey = "name",
  valueKey = "_id",
}: MultiSelectApiProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchItems();
  }, [endpoint]);

  const fetchItems = async () => {
    try {
      const res = await axios.get(endpoint);

      setItems(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter((item) =>
    String(item[labelKey] || "")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  //   const toggleSelection = (id: string) => {
  //     const exists = value.includes(id);

  //     if (exists) {
  //       onChange(value.filter((item) => item !== id));
  //     } else {
  //       onChange([...value, id]);
  //     }
  //   };
  const toggleSelection = (id: string) => {
    const exists = value.includes(id);

    if (exists) {
      onChange(value.filter((item) => item !== id));
    } else {
      onChange([...value, id]);
    }

    if (!exists) {
      setSearch("");
    }
  };
  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {items
            .filter((item) => value.includes(String(item[valueKey])))
            .map((item) => (
              <div
                key={item[valueKey]}
                // className="flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                className="
  flex items-center gap-2
  bg-orange-50
  border border-orange-200
  text-orange-700
  px-3 py-1.5
  rounded-full
  text-sm
"
              >
                {item[labelKey]}

                <button
                  type="button"
                  onClick={() => toggleSelection(String(item[valueKey]))}
                  className="font-bold"
                >
                  ×
                </button>
              </div>
            ))}
        </div>
      )}
      <input
        type="text"
        placeholder="Search Technologies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        // className="w-full border rounded-lg p-2"
        className="
  w-full
  border
  border-slate-200
  rounded-xl
  px-4
  py-2.5
  focus:outline-none
  focus:ring-2
  focus:ring-orange-200
  focus:border-orange-400
"
      />
      <p className="text-xs text-gray-500">
        {filteredItems.length} technologies found
      </p>
      {loading ? (
        <div>Loading...</div>
      ) : (
        // <div className="border rounded-xl bg-gray-50 p-3 max-h-56 overflow-y-auto">
        <div
          className="
    border
    rounded-xl
    bg-gray-50
    p-3
    max-h-56
    overflow-y-auto
    custom-scrollbar
    pr-2
  "
        >
          <div className="grid grid-cols-2 gap-2">
            {filteredItems.map((item) => {
              const id = String(item[valueKey]);
              const selected = value.includes(id);

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSelection(id)}
                  className={`
          flex items-center gap-3
          p-3
          rounded-xl
          border
          text-left
         transition-all duration-200
hover:shadow-md
hover:-translate-y-0.5
          ${
            selected
              ? "border-orange-500 bg-orange-50 ring-1 ring-orange-200"
              : "border-gray-200 bg-white hover:border-orange-300"
          }
        `}
                >
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="w-10 h-10 object-contain shrink-0"
                    />
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>

                    {/* {item.category && (
                      <p className="text-xs text-gray-500">{item.category}</p>
                    )} */}
                  </div>

                  {selected && (
                    <div className="text-orange-500 font-bold">✓</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
