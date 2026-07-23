"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import MasterDialog from "./MasterDialog";

interface MasterTableProps {
  title: string;
  endpoint: string;
  fields: readonly any[];
}

export default function MasterTable({
  title,
  endpoint,
  fields,
}: MasterTableProps) {
  const [data, setData] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [technologyFilter, setTechnologyFilter] = useState("");
  const [technologies, setTechnologies] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  const fetchData = async () => {
    try {
      const res = await axios.get(endpoint);

      console.log("DATA", res.data);
      const records = Array.isArray(res.data) ? res.data : res.data.data || [];

      setData(records);
      // setData(res.data||[]);
      console.log("MEDIA RESPONSE", res.data);
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async (id: string) => {
    try {
      const confirmed = window.confirm("Are you sure?");

      if (!confirmed) return;

      await axios.delete(`${endpoint}/${id}`);

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };
  // const filteredData = data.filter((item) => {
  //   if (!technologyFilter) return true;

  //   return item.technologyIds?.some(
  //     (tech: any) => String(tech._id) === technologyFilter,
  //   );
  // });
  const filteredData = data.filter((item) => {
    const matchesSearch =
      !search ||
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.slug?.toLowerCase().includes(search.toLowerCase());

    const matchesTechnology =
      !technologyFilter ||
      item.technologyIds?.some(
        (tech: any) => String(tech._id) === technologyFilter,
      );

    return matchesSearch && matchesTechnology;
  });
  const isTopicPage = endpoint === "/api/masters/topics";
  useEffect(() => {
    if (isTopicPage) {
      loadTechnologies();
    }
  }, [isTopicPage]);
  const loadTechnologies = async () => {
    try {
      const res = await axios.get("/api/masters/technology");

      setTechnologies(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="rounded-xl border bg-white p-4 mt-4">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      {/* <div>Total Records: {data.length}</div> */}
      {/* <div>Total Records: {filteredData.length}</div> */}
      <div className="text-sm text-gray-500">
        Showing {filteredData.length} of {data.length} records
      </div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="flex gap-3 items-center">
          <input
            type="text"
            placeholder="Search Topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />
          {isTopicPage && (
            <select
              value={technologyFilter}
              onChange={(e) => setTechnologyFilter(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All Technologies</option>

              {technologies.map((tech) => (
                <option key={tech._id} value={tech._id}>
                  {tech.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-orange-500 text-white rounded"
        >
          Add New
        </button>
        <MasterDialog
          open={open}
          title={title}
          endpoint={endpoint}
          fields={fields}
          initialData={selectedItem}
          onClose={() => {
            setOpen(false);
            setSelectedItem(null);
          }}
          onSuccess={fetchData}
        />
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b bg-gray-50">
            {fields.map((field) => (
              <th key={field.name} className="text-left p-3 font-semibold">
                {field.label}
              </th>
            ))}

            <th className="text-left p-3 font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item._id} className="border-b hover:bg-gray-50">
              {fields?.map((field) => (
                <td key={field.name} className="p-3">
                  {field.type === "image" ? (
                    item[field.name] ? (
                      <img
                        src={item[field.name]}
                        alt={item.name || "icon"}
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      "-"
                    )
                  ) : field.type === "color" ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded border"
                        style={{
                          backgroundColor: item[field.name],
                        }}
                      />
                      <span>{item[field.name]}</span>
                    </div>
                  ) : field.type === "checkbox" ? (
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        item[field.name]
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item[field.name] ? "Active" : "Inactive"}
                    </span>
                  ) : field.name === "technologyIds" ? (
                    Array.isArray(item.technologyIds) ? (
                      <div className="flex flex-wrap gap-1">
                        {item.technologyIds.map((tech: any) => (
                          <span
                            key={tech._id}
                            className="
            px-2 py-1
            text-xs
            rounded-full
            bg-orange-100
            text-orange-700
          "
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      "-"
                    )
                  ) : field.name === "mediaAssetId" ? (
                    <div className="flex items-center gap-2">
                      {item.mediaAssetId?.fileUrl && (
                        <img
                          src={item.mediaAssetId.fileUrl}
                          className="w-8 h-8 object-contain"
                        />
                      )}

                      <span>{item.mediaAssetId?.name}</span>
                    </div>
                  ) : (
                    String(item[field.name] ?? "-")
                  )}
                </td>
              ))}

              <td className="p-3 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedItem(item);
                    setOpen(true);
                  }}
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
