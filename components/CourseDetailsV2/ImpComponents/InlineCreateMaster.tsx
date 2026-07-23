// components/admin/InlineCreateMaster.tsx
"use client";

import { MASTER_CONFIG } from "@/lib/masters-config";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface InlineMasterCreatorProps {
  masterType: keyof typeof MASTER_CONFIG;
  label: string;
  onCreated?: (item: any) => void;
}
export default function InlineCreateMaster({
  label,
  masterType,
  onCreated,
}: InlineMasterCreatorProps) {
  const [mediaAssets, setMediaAssets] = useState<any[]>([]);
  //   const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [isTechModalOpen, setIsTechModalOpen] = useState(false);
//   const selectedAsset = mediaAssets.find(
//     (asset) => asset._id === formData.mediaAssetId,
//   );
const getSelectedAsset = (fieldName: string) =>
  mediaAssets.find((asset) => asset._id === formData[fieldName]);
  const [apiOptions, setApiOptions] = useState<Record<string, any[]>>({});

  const config = MASTER_CONFIG[masterType];
  const handleSave = async () => {
    const nameField = config.fields.find(
      (f) => f.name === "name" || f.name === "title" || f.name === "role",
    );

    if (nameField && !formData[nameField.name]) {
      toast.error(`${nameField.label} required`);
      return;
    }

    const hasCategory = config.fields.some((f) => f.name === "category");

    if (hasCategory && !formData.category) {
      toast.error("Category required");
      return;
    }

    const hasMedia = config.fields.some((f) => f.name === "mediaAssetId");

    if (hasMedia && !formData.mediaAssetId) {
     toast.error("Media Asset required");
      return;
    }
    try {
      setLoading(true);

      const res = await fetch(config.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          isActive: true,
        }),
      });

    

      
const data = await res.json();

if (!res.ok) {
  throw new Error(data.message || "Failed");
}

      onCreated?.(data.data || data);
      setIsTechModalOpen(false);
      setFormData({});
}catch(err:any){
  toast.error(err.message);
} finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const loadAssets = async () => {
      const res = await fetch("/api/masters/media");
      const data = await res.json();

      setMediaAssets(Array.isArray(data.data) ? data.data : []);
    };

    if (isTechModalOpen) {
      loadAssets();
    }
  }, [isTechModalOpen]);

  useEffect(() => {
    const loadApiOptions = async () => {
      const fields = config.fields.filter((f) => f.type === "multi-select-api");

      const results: Record<string, any[]> = {};

      for (const field of fields) {
        const res = await fetch(field.endpoint);
        const data = await res.json();

        results[field.name] = Array.isArray(data) ? data : data.data || [];
      }

      setApiOptions(results);
    };

    if (isTechModalOpen) {
      loadApiOptions();
    }
  }, [isTechModalOpen, config.fields]);

  
  const hasSlugField = config.fields.some((f) => f.name === "slug");


  const renderField = (field: any) => {
    const primaryField =
      field.name === "name" || field.name === "title" || field.name === "role";
    switch (field.type) {
      case "text":
        return (
          <input
            value={formData[field.name] || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                [field.name]: e.target.value,

                // ...(field.name === "name" ||
                // field.name === "title" ||
                // field.name === "role"

                ...(hasSlugField && primaryField
                  ? {
                      slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                    }
                  : {}),
              }))
            }
            placeholder={field.label}
            className="w-full border rounded px-3 py-2"
          />
        );

      case "select":
        return (
          <Select
            value={formData[field.name] || ""}
            onValueChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                [field.name]: value,
              }))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={field.label} />
            </SelectTrigger>

            <SelectContent>
              {field.options?.map((option: string) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "asset-selector":{
        const selectedAsset = getSelectedAsset(field.name);
        return (
          <Select
            key={field.name}
            // value={formData.mediaAssetId || ""}
            value={formData[field.name] || ""}
            onValueChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                // mediaAssetId: value,
                [field.name]: value,
              }))
            }
          >
            <SelectTrigger className="w-full">
              {selectedAsset ? (
                <div className="flex items-center gap-2">
                  <img
                    src={selectedAsset.fileUrl}
                    alt={selectedAsset.name}
                    className="h-6 w-6 object-contain"
                  />
                  <span>{selectedAsset.name}</span>
                </div>
              ) : (
                <SelectValue placeholder="Select Media Asset" />
              )}
            </SelectTrigger>

            <SelectContent>
              {mediaAssets.map((asset) => (
                <SelectItem key={asset._id} value={asset._id}>
                  <div className="flex items-center gap-3">
                    <img
                      src={asset.fileUrl}
                      alt={asset.name}
                      className="h-8 w-8 object-contain"
                    />
                    <span>{asset.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
}
      case "color":
        return (
          <input
            type="color"
            value={formData[field.name] || "#000000"}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                [field.name]: e.target.value,
              }))
            }
            className="h-12 w-full"
          />
        );

      case "checkbox":
        return (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData[field.name] ?? true}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  [field.name]: e.target.checked,
                }))
              }
            />
            {field.label}
          </label>
        );
      case "multi-select-api":
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium">{field.label}</label>

            <div className="max-h-40 overflow-y-auto border rounded-lg p-2">
              {(apiOptions[field.name] || []).map((item) => {
                const selected =
                  formData[field.name]?.includes(item[field.valueKey]) || false;

                return (
                  <label
                    key={item[field.valueKey]}
                    className="flex items-center gap-2 py-1"
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={(e) => {
                        const current = formData[field.name] || [];

                        setFormData((prev) => ({
                          ...prev,
                          [field.name]: e.target.checked
                            ? [...current, item[field.valueKey]]
                            : current.filter(
                                (id: string) => id !== item[field.valueKey],
                              ),
                        }));
                      }}
                    />

                    {item[field.labelKey]}
                  </label>
                );
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    //     <div>
    //       <Dialog open={isTechModalOpen} onOpenChange={setIsTechModalOpen}>
    //         <DialogTrigger asChild>
    //           <button
    //             type="button"
    //             className="
    //       inline-flex
    //       items-center
    //       gap-2
    //       rounded-lg
    //       bg-orange-500
    //       px-3
    //       py-2
    //       text-white
    //       text-sm
    //       hover:bg-orange-600
    //       "
    //           >
    //             + Add {label}
    //           </button>
    //         </DialogTrigger>

    //         {/* <DialogContent className="max-w-lg"> */}
    //         <DialogContent className="max-w-lg space-y-5">
    //           <DialogHeader>
    //             <DialogTitle>Add {label}</DialogTitle>
    //           </DialogHeader>
    //           <div className="space-y-3">
    //             <input
    //               value={formData.name || ""}
    //               onChange={(e) =>
    //                 setFormData((prev) => ({
    //                   ...prev,
    //                   name: e.target.value,
    //                   slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
    //                 }))
    //               }
    //               placeholder={`${label} name`}
    //               className="w-full border rounded px-3 py-2"
    //             />
    //             <Select
    //               value={formData.category || ""}
    //               onValueChange={(value) =>
    //                 setFormData((prev) => ({
    //                   ...prev,
    //                   category: value,
    //                 }))
    //               }
    //             >
    //               <SelectTrigger className="w-full">
    //                 <SelectValue placeholder="Select Category" />
    //               </SelectTrigger>

    //               <SelectContent>
    //                 {config.fields
    //                   .find((f) => f.name === "category")
    //                   ?.options?.map((option) => (
    //                     <SelectItem key={option} value={option}>
    //                       {option}
    //                     </SelectItem>
    //                   ))}
    //               </SelectContent>
    //             </Select>
    //           </div>
    //           <div className="space-y-3">
    //             <Select
    //               value={formData.mediaAssetId || ""}
    //               onValueChange={(value) =>
    //                 setFormData((prev) => ({
    //                   ...prev,
    //                   mediaAssetId: value,
    //                 }))
    //               }
    //             >
    //               {/* <SelectTrigger className="w-full">
    //                 <SelectValue placeholder="Select Media Asset" />
    //               </SelectTrigger> */}
    //               <SelectTrigger className="w-full">
    //                 {selectedAsset ? (
    //                   <div className="flex items-center gap-2">
    //                     <img
    //                       src={selectedAsset.fileUrl}
    //                       alt={selectedAsset.name}
    //                       className="h-6 w-6 object-contain"
    //                     />

    //                     <span>{selectedAsset.name}</span>
    //                   </div>
    //                 ) : (
    //                   <SelectValue placeholder="Select Media Asset" />
    //                 )}
    //               </SelectTrigger>

    //               <SelectContent>
    //                 {mediaAssets.map((asset) => (
    //                   <SelectItem key={asset._id} value={asset._id}>
    //                     <div className="flex items-center gap-3">
    //                       <img
    //                         src={asset.fileUrl}
    //                         alt={asset.name}
    //                         className="h-8 w-8 object-contain"
    //                       />
    //                       <span>{asset.name}</span>
    //                     </div>
    //                   </SelectItem>
    //                 ))}
    //               </SelectContent>
    //             </Select>
    //           </div>
    //           <div className="flex gap-2 mt-3">
    //             <button
    //               type="button"
    //               onClick={handleSave}
    //               disabled={loading}
    //               className="px-3 py-2 bg-blue-600 text-white rounded"
    //             >
    //               Save
    //             </button>

    //             <button
    //               type="button"
    //               onClick={() => setIsTechModalOpen(false)}
    //               className="px-3 py-2 border rounded"
    //             >
    //               Cancel
    //             </button>
    //           </div>
    //         </DialogContent>
    //       </Dialog>
    //     </div>
    //   );

    <div>
      <Dialog open={isTechModalOpen} onOpenChange={setIsTechModalOpen}>
        <DialogTrigger asChild>
          <button
            type="button"
            className="
          inline-flex
          items-center
          gap-2
          rounded-lg
          bg-orange-500
          px-3
          py-2
          text-white
          text-sm
          hover:bg-orange-600
          "
          >
            + Add {label}
          </button>
        </DialogTrigger>

        <DialogContent className="max-w-lg space-y-5">
          <DialogHeader>
            <DialogTitle>Add {label}</DialogTitle>
          </DialogHeader>

          {/* Dynamic fields */}
          <div className="space-y-4">
            {config.fields.map((field) => (
              <div key={field.name}>{renderField(field)}</div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={loading}
              className="px-3 py-2 bg-blue-600 text-white rounded"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setIsTechModalOpen(false)}
              className="px-3 py-2 border rounded"
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
