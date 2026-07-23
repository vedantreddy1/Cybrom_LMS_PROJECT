"use client";

import axios from "axios";
import { useEffect, useMemo, useState } from "react";

interface AssetSelectorProps {
  value?: string;
  onChange: (id: string) => void;

  type?: string;
  category?: string;
}
export default function AssetSelector({
  value,
  onChange,
  type,
  category,
}: AssetSelectorProps) {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await axios.get("/api/masters/media");

      setAssets(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAssets = assets.filter((asset) => {
    const isSelected = String(asset._id) === String(value);

    if (isSelected) return false;

    const searchMatch = asset.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const typeMatch = type ? asset.type === type : true;

    const categoryMatch = category ? asset.category === category : true;

    return asset.isActive && searchMatch && typeMatch && categoryMatch;
  });

const selectedAsset = assets.find(
  (asset) => String(asset._id) === String(value),
);
  return (
    <div className="space-y-4">
      <input
        placeholder="Search Assets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-2"
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {filteredAssets.length} assets found
        </p>
      </div>
      {selectedAsset && (
        <div className="border rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={selectedAsset.fileUrl}
              alt={selectedAsset.name}
              className="w-8 h-8 object-contain"
            />

            <div>
              <p className="font-medium">{selectedAsset.name}</p>
              <p className="text-xs text-gray-500">
                {selectedAsset.type}
                {selectedAsset.category ? ` • ${selectedAsset.category}` : ""}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onChange("")}
            className="text-red-500 text-sm hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {loading ? (
        <div>Loading Assets...</div>
      ) : (
        // <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto">
        <div
          className="
    grid
    grid-cols-2
    gap-2
    max-h-64
    overflow-y-auto
    overflow-x-hidden
    custom-scrollbar
    pr-1
  "
        >
          {filteredAssets.map((asset) => (
            <button
              key={asset._id}
              type="button"
              onClick={() => {
                onChange(asset._id);
                setSearch("");
              }}
              //             className="
              //   flex items-center gap-3
              //   p-3
              //   rounded-xl
              //   border
              //   bg-white
              //   hover:border-orange-300
              //   hover:shadow-sm
              //   transition-all
              //   text-left
              // "
              className={`
  flex items-center gap-3
  p-3
  rounded-xl
  border
  bg-white
  text-left
  transition-all duration-200
  hover:border-orange-400
  hover:bg-orange-50
  hover:shadow-md
  ${
    String(asset._id) === String(value)
      ? "border-orange-500 bg-orange-50"
      : "border-slate-200"
  }
`}
            >
              {/* <img
                src={asset.fileUrl}
                alt={asset.name}
                className="w-10 h-10 object-contain shrink-0"
              /> */}
              <img
                src={asset.fileUrl}
                alt={asset.name}
                className="
    w-12
    h-12
    object-contain
    shrink-0
    rounded-lg
    bg-slate-50
    p-1
  "
              />

              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{asset.name}</p>

                {/* <p className="text-xs text-gray-500">
                  {asset.type}
                  {asset.category ? ` • ${asset.category}` : ""}
                </p> */}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
