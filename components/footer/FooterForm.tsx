"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
interface CompanyLogo {
  logo: string;
  url: string;
}

interface Link {
  label: string;
  url: string;
}

interface SocialIcon {
  icon?: string;       // icon name like "facebook"
  iconUrl?: string;    // uploaded icon image URL
  url: string;         // link URL
}


export interface FooterFormData {
  companyName: string;
  companyLogo: CompanyLogo;
  companyDescription: string;
   contactInfo?: {
    email?: string;
    phone?: string;
    address?: string;
  }; 
  quickLinks: Link[];
  extraLinks: Link[];
  policies: Link[];
  socialIcons: SocialIcon[];
  copyright: string;
}

interface FooterFormProps {
  initialData?: FooterFormData | null;
  onSubmit?: (data: FooterFormData) => Promise<void>;
  action?: (dataStr: string) => Promise<void>;
}

export default function FooterForm({ initialData, onSubmit, action }: FooterFormProps) {
  const [formData, setFormData] = useState<FooterFormData>({
    companyName: "",
    companyLogo: { logo: "", url: "" },
    companyDescription: "",
    quickLinks: [],
    extraLinks: [],
    policies: [],
    socialIcons: [],
    copyright: "",
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    if (initialData) {
      setFormData({
        companyName: initialData.companyName || "",
        companyLogo: {
          logo: initialData.companyLogo?.logo || "",
          url: initialData.companyLogo?.url || "",
        },
        companyDescription: initialData.companyDescription || "",
        contactInfo: {
          email: initialData.contactInfo?.email || "",
          phone: initialData.contactInfo?.phone || "",
          address: initialData.contactInfo?.address || "",
        },
        quickLinks: initialData.quickLinks || [],
        extraLinks: initialData.extraLinks || [],
        policies: initialData.policies || [],
        socialIcons: initialData.socialIcons || [],
        copyright: initialData.copyright || "",
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (
    field: keyof FooterFormData,
    index: number,
    key: string,
    value: string
  ) => {
    setFormData((prev) => {
      const copy = [...(prev[field] as any[])];
      copy[index][key] = value;
      return { ...prev, [field]: copy };
    });
  };

  const handleAddItem = (field: keyof FooterFormData, newItem: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...(prev[field] as any[]), newItem],
    }));
  };

  const handleRemoveItem = (field: keyof FooterFormData, index: number) => {
    setFormData((prev) => {
      const copy = [...(prev[field] as any[])];
      copy.splice(index, 1);
      return { ...prev, [field]: copy };
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    const form = new FormData();
    form.append("file", file);

    try {
      setUploading(true);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (data.secure_url) {
        setFormData((prev) => ({
          ...prev,
          companyLogo: { ...prev.companyLogo, logo: data.secure_url },
        }));
      }
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client validation
    if (!formData.companyName.trim()) {
      setError('Company name is required');
      return;
    }
    if (!formData.companyLogo.logo.trim()) {
      setError('Please upload company logo');
      return;
    }
    if (!formData.companyDescription.trim()) {
      setError('Company description is required');
      return;
    }
    setError('');

    setSubmitting(true);
    try {
      if (action) {
        await action(JSON.stringify(formData));
      } else if (onSubmit) {
        await onSubmit(formData);
      }
    } catch (err) {
      setError('Failed to save footer. Please check logo upload and try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };


  return (
   <form onSubmit={handleSubmit} className="max-w-full mx-auto space-y-6 p-4 sm:p-6 lg:p-8">

      {/* COMPANY INFO */}
      <Card>
        <CardHeader>
          <CardTitle>Footer Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Company Name */}
<label className="block text-sm font-medium mb-1">Company Name *</label>
          <Input
            type="text"
            name="companyName"
            placeholder="Enter company name"
            value={formData.companyName}
            onChange={handleChange}
            required
          />


          {/* Company Logo */}
          <div className="space-y-2">
            <label className="block text-sm font-medium mb-1">Company Logo Upload *</label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              required={!formData.companyLogo.logo}
            />
            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
            {formData.companyLogo.logo && (
              <img src={formData.companyLogo.logo} alt="Logo Preview" className="h-16 mt-2 rounded border" />
            )}
            <label className="block text-sm font-medium mb-1">Company Website URL</label>
            <Input
              type="url"
              placeholder="https://company.com"
              value={formData.companyLogo.url}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  companyLogo: { ...prev.companyLogo, url: e.target.value },
                }))
              }
            />
          </div>


          {/* Company Description */}
<label className="block text-sm font-medium mb-1">Company Description *</label>
          <Textarea
            name="companyDescription"
            placeholder="Brief description about your company"
            value={formData.companyDescription}
            onChange={handleChange}
            rows={3}
            required
          />


        </CardContent>
      </Card>

      {/* CONTACT INFO */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Input
              type="email"
              placeholder="Email"
              value={formData.contactInfo?.email || ""}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  contactInfo: { ...prev.contactInfo, email: e.target.value },
                }))
              }
            />
            <Input
              type="text"
              placeholder="Phone"
              value={formData.contactInfo?.phone || ""}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  contactInfo: { ...prev.contactInfo, phone: e.target.value },
                }))
              }
            />
            <Input
              type="text"
              placeholder="Address"
              value={formData.contactInfo?.address || ""}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  contactInfo: { ...prev.contactInfo, address: e.target.value },
                }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* QUICK LINKS */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {formData.quickLinks.map((link: any, i: number) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2 items-center">
              <Input
                placeholder="Label"
                value={link.label}
                onChange={(e) => handleNestedChange("quickLinks", i, "label", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="URL"
                value={link.url}
                onChange={(e) => handleNestedChange("quickLinks", i, "url", e.target.value)}
                className="flex-1"
              />
              <Button type="button" variant="destructive" onClick={() => handleRemoveItem("quickLinks", i)}>✕</Button>
            </div>
          ))}
          <Button type="button" onClick={() => handleAddItem("quickLinks", { label: "", url: "" })}>+ Add Quick Link</Button>
        </CardContent>
      </Card>

      {/* EXTRA LINKS */}
      <Card>
        <CardHeader>
          <CardTitle>Extra Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {formData.extraLinks.map((link: any, i: number) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2 items-center">
              <Input
                placeholder="Label"
                value={link.label}
                onChange={(e) => handleNestedChange("extraLinks", i, "label", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="URL"
                value={link.url}
                onChange={(e) => handleNestedChange("extraLinks", i, "url", e.target.value)}
                className="flex-1"
              />
              <Button type="button" variant="destructive" onClick={() => handleRemoveItem("extraLinks", i)}>✕</Button>
            </div>
          ))}
          <Button type="button" onClick={() => handleAddItem("extraLinks", { label: "", url: "" })}>+ Add Extra Link</Button>
        </CardContent>
      </Card>

      {/* POLICIES */}
      <Card>
        <CardHeader>
          <CardTitle>Policies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {formData.policies.map((policy: any, i: number) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2 items-center">
              <Input
                placeholder="Label"
                value={policy.label}
                onChange={(e) => handleNestedChange("policies", i, "label", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="URL"
                value={policy.url}
                onChange={(e) => handleNestedChange("policies", i, "url", e.target.value)}
                className="flex-1"
              />
              <Button type="button" variant="destructive" onClick={() => handleRemoveItem("policies", i)}>✕</Button>
            </div>
          ))}
          <Button type="button" onClick={() => handleAddItem("policies", { label: "", url: "" })}>+ Add Policy</Button>
        </CardContent>
      </Card>

      {/* SOCIAL ICONS */}
  <Card>
  <CardHeader>
    <CardTitle>Social Icons</CardTitle>
  </CardHeader>
  <CardContent className="space-y-2">
    {formData.socialIcons.map((icon: any, i: number) => (
      <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
        {/* Icon Name */}
        <Input
          placeholder="Icon (e.g. facebook)"
          value={icon.icon || ""}
          onChange={(e) => handleNestedChange("socialIcons", i, "icon", e.target.value)}
          className="w-full"
        />

        {/* Icon File Upload */}
        <Input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            if (!e.target.files || e.target.files.length === 0) return;
            const file = e.target.files[0];
            const form = new FormData();
            form.append("file", file);
            try {
              setUploading(true);
              const res = await fetch("/api/upload", { method: "POST", body: form });
              const data = await res.json();
              if (data.secure_url) {
                setFormData((prev: any) => {
                  const copy = [...(prev.socialIcons || [])];
                  copy[i] = { ...copy[i], iconUrl: data.secure_url, icon: "" };
                  return { ...prev, socialIcons: copy };
                });
              }
            } catch (err) {
              console.error(err);
            } finally {
              setUploading(false);
            }
          }}
          className="w-full"
        />

        {/* URL Input */}
        <Input
          placeholder="URL"
          value={icon.url || ""}
          onChange={(e) => handleNestedChange("socialIcons", i, "url", e.target.value)}
          className="w-full"
        />

        {/* Optional Preview or Remove button in new row */}
        <div className="col-span-1 sm:col-span-3 flex items-center gap-2 mt-2">
          {icon.iconUrl && <img src={icon.iconUrl} alt="Social Icon" className="h-6 w-6 rounded" />}
          <Button type="button" variant="destructive" onClick={() => handleRemoveItem("socialIcons", i)}>✕</Button>
        </div>
      </div>
    ))}

    <Button type="button" onClick={() => handleAddItem("socialIcons", { icon: "", url: "", iconUrl: "" })}>
      + Add Social Icon
    </Button>
  </CardContent>
</Card>


      {/* COPYRIGHT */}
      <Card>
        <CardHeader>
          <CardTitle>Copyright</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="text"
            name="copyright"
            placeholder="© 2025 Company Name. All rights reserved."
            value={formData.copyright}
            onChange={handleChange}
          />
        </CardContent>
      </Card>

      {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded mb-4">{error}</div>}
      <Button type="submit" disabled={submitting} className="w-full bg-green-600">
        {submitting ? 'Saving...' : 'Save Footer'}
      </Button>

    </form>
  );
}
