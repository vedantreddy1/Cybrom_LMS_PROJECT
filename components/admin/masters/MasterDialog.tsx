"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import AssetSelector from "@/app/admin/mediaIcon/AssetSelector";
import MultiSelectApi from "@/app/admin/masters/MultiSelectApi";


interface MasterDialogProps {
  open: boolean;
  onClose: () => void;
  endpoint: string;
  initialData?: any;
  onSuccess: () => void;
  title: string;
  fields: readonly any[];
}
export default function MasterDialog({
  open,
  onClose,
  endpoint,
  onSuccess,
  title,
  initialData,
  fields = [],
}: MasterDialogProps) {
  const [formData, setFormData] = useState<any>({
    isActive: true,
  });
  useEffect(() => {
    if (!initialData) return;

    const data: any = {};

    // fields.forEach((field) => {
    //   // data[field.name] = initialData[field.name] || "";
    //   data[field.name] =
    //     initialData[field.name] ??
    //     (field.type === "multi-select-api" ? [] : "");
    // });
    fields.forEach((field) => {
      if (
        field.type === "multi-select-api" &&
        Array.isArray(initialData[field.name])
      ) {
        data[field.name] = initialData[field.name].map((item: any) =>
          typeof item === "object" ? item._id : item,
        );
      } else if (field.type === "asset-selector" && initialData[field.name]) {
        data[field.name] =
          typeof initialData[field.name] === "object"
            ? initialData[field.name]._id
            : initialData[field.name];
      } else {
        data[field.name] = initialData[field.name] ?? "";
      }
    });

    data.isActive = initialData.isActive ?? true;

    setFormData(data);
  }, [initialData, fields]);

  if (!open) return null;

  const resetForm = () => {
    const data: any = {
      isActive: true,
    };

    fields.forEach((field) => {
      data[field.name] = "";
    });

    setFormData(data);
  };
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: string,
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: preview,
      [`${fieldName}File`]: file,
    }));
  };

  const uploadToCloudinary = async (file: File) => {
    const formData = new FormData();

    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    return data.secure_url;
  };
 const handleSubmit = async () => {
   try {
     const payload = { ...formData };

     for (const field of fields) {
       if (field.type === "image") {
       
         const file = formData[`${field.name}File`];

         if (file) {
           console.log("UPLOADING", file.name);
           payload[field.name] = await uploadToCloudinary(file);
        console.log("UPLOADED URL", payload[field.name]);
         }

         delete payload[`${field.name}File`];
       }
     }

     if (initialData?._id) {
       await axios.put(`${endpoint}/${initialData._id}`, payload);
     } else {
      console.log("FINAL PAYLOAD", payload);
       await axios.post(endpoint, payload);
     }

     onSuccess();
     onClose();
     resetForm();
   } catch (error) {
     console.error(error);
   }
 };

 const generateSlug = (value: string) =>
   value
     .toLowerCase()
     .trim()
     .replace(/\s+/g, "-")
     .replace(/[^\w-]+/g, "");
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      {/* <div className="bg-white rounded-xl p-6 w-full max-w-lg"> */}
      <div
        className="
    bg-white
    rounded-xl
    p-6
    w-full
    max-w-4xl
    max-h-[90vh]
    overflow-y-auto
  "
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">
            {initialData ? `Edit ${title}` : `Add ${title}`}
          </h2>

          <button onClick={onClose} className="text-gray-500 hover:text-black">
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block mb-1 text-sm font-medium">
                {field.label}
              </label>

              {field.type === "text" && (
                <input
                  value={formData[field.name] || ""}
                  onChange={(e) => {
                    const value = e.target.value;

                    const updated = {
                      ...formData,
                      [field.name]: value,
                    };

                    if (
                      field.name === "name" &&
                      fields.some((f) => f.name === "slug")
                    ) {
                      updated.slug = generateSlug(value);
                    }

                    setFormData(updated);
                  }}
                  className="w-full border rounded p-2"
                />
              )}

              {field.type === "textarea" && (
                <textarea
                  value={formData[field.name] || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [field.name]: e.target.value,
                    })
                  }
                  className="w-full border rounded p-2"
                />
              )}

              {field.type === "color" && (
                <input
                  type="color"
                  value={formData[field.name] || "#f97316"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [field.name]: e.target.value,
                    })
                  }
                />
              )}
              {field.type === "checkbox" && (
                <input
                  type="checkbox"
                  checked={formData[field.name] ?? false}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [field.name]: e.target.checked,
                    })
                  }
                />
              )}
              {field.type === "multi-select-api" && (
                <MultiSelectApi
                  endpoint={field.endpoint}
                  value={formData[field.name] || []}
                  labelKey={field.labelKey}
                  valueKey={field.valueKey}
                  onChange={(ids) =>
                    setFormData({
                      ...formData,
                      [field.name]: ids,
                    })
                  }
                />
              )}
              {field.type === "asset-selector" && (
                <AssetSelector
                  value={formData[field.name]}
                  type={field.assetType}
                  onChange={(id) =>
                    setFormData({
                      ...formData,
                      [field.name]: id,
                    })
                  }
                />
              )}
              {field.type === "select" && (
                <select
                  value={formData[field.name] || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [field.name]: e.target.value,
                    })
                  }
                  className="w-full border rounded p-2"
                >
                  <option value="">Select</option>

                  {(field.options || []).map((option: string) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}
              {field.type === "image" && (
                <div className="space-y-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, field.name)}
                  />

                  {formData[field.name] && (
                    <img
                      src={formData[field.name]}
                      alt="preview"
                      className="w-16 h-16 object-contain border rounded"
                    />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-white pt-4 flex justify-end gap-3 mt-6 border-t">
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-orange-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
