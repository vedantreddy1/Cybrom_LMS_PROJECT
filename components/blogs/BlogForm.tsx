"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// import { AlertDialog, AlertDialogDescription } from "../ui/alert-dialog";
import { Info } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Checkbox } from "../ui/checkbox";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

interface Props {
  categoryId: string;
  initialData?: any;
}
interface Option {
  title: string;
  slug: string;
}
interface TypeOption {
  title: string;
  slug: string;
}

interface SubprogramOption {
  title: string;
  slug: string;
  types: TypeOption[];
}

interface ProgramOption {
  title: string;
  slug: string;
  subprograms: SubprogramOption[];
}

export default function BlogForm({ categoryId, initialData }: Props) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [image, setImage] = useState(initialData?.image || "");
  const [author, setAuthor] = useState(initialData?.author || "Cybrom Team");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [isFeatured, setIsFeatured] = useState(
    initialData?.isFeatured || false,
  );

  const [displayOrder, setDisplayOrder] = useState(
    initialData?.displayOrder ?? 1,
  );

  const [showOnHomepage, setShowHomepage] = useState(
    initialData?.showOn?.homepage ?? false,
  );

  // const [selectedPrograms, setSelectedPrograms] = useState<string[]>(
  //   initialData?.showOn?.programs ?? [],
  // );

  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedSubprograms, setSelectedSubprograms] = useState<string[]>([]);

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const [pageOptions, setPageOptions] = useState<{
    programs: ProgramOption[];
  }>({
    programs: [],
  });
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [longDescription, setLongDescription] = useState(
    initialData?.longDescription || "",
  );
  const [readTime, setReadTime] = useState(initialData?.readTime || 1);
  const [date, setDate] = useState(
    initialData?.date
      ? new Date(initialData.date).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10),
  );
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(
    initialData?.metaDescription || "",
  );
  const [metaKeywords, setMetaKeywords] = useState(
    initialData?.metaKeywords?.join(", ") || "",
  );

  const router = useRouter();
  const editor = useRef<any>(null);

  const editorConfig = useMemo(
    () => ({
      readonly: false,
      toolbarSticky: true,
      uploader: { insertImageAsBase64URI: true },
    }),
    [],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const loadPageOptions = async () => {
    const res = await axios.get("/api/blog/page-options");
    setPageOptions(res.data);
  };

  const uploadImage = async (): Promise<string> => {
    if (!file) return image;
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data.secure_url;
  };

  const replaceBase64Images = async (html: string) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    const imgs = div.querySelectorAll("img");

    for (const img of imgs) {
      const src = img.getAttribute("src");
      if (src?.startsWith("data:image")) {
        const blob = await (await fetch(src)).blob();
        const file = new File([blob], "editor-image.png", { type: blob.type });

        const formData = new FormData();
        formData.append("file", file);

        const uploadRes = await axios.post("/api/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        img.setAttribute("src", uploadRes.data.secure_url);
      }
    }

    return div.innerHTML;
  };
  // const currentProgram = pageOptions.programs.find(
  //   (program: any) => program.slug === selectedProgram,
  // );
const currentProgram = pageOptions.programs.find(
  (program: any) => program.slug === selectedProgram,
);
const availableTypes =
  currentProgram?.subprograms
    ?.filter((sub) => selectedSubprograms.includes(sub.slug))
    .flatMap((sub) => sub.types) || [];
  const handleSubmit = async () => {
    try {
      const uploadedImage = await uploadImage();
      const editorHtml = editor.current?.editor?.value || longDescription;
      const updatedLongDesc = await replaceBase64Images(editorHtml);

      const data = {
        title,
        slug,
        image: uploadedImage,
        description,
        longDescription: updatedLongDesc,
        excerpt,
        author,
        showOn: {
          homepage: showOnHomepage,
          programs: selectedProgram,
          subprograms: selectedSubprograms,
          types: selectedTypes,
        },
        displayOrder,
        isFeatured,
        readTime,
        date,
        metaTitle,
        metaDescription,
        metaKeywords: metaKeywords.split(",").map((k: string) => k.trim()),
      };
      console.log({
        selectedProgram,
        selectedSubprograms,
        selectedTypes,
      });
      let response;

      if (initialData?._id) {
        response = await axios.patch(
          `/api/categories/${categoryId}/blogs/${initialData._id}`,
          data,
        );
      } else {
        response = await axios.post(
          `/api/categories/${categoryId}/blogs`,
          data,
        );
      }

      toast.success("Blog saved successfully!"); // 🟢 SUCCESS

      router.push(`/admin/categories/${categoryId}/blogs`);
    } catch (error: any) {
      console.error(error);

      // Extract backend API error
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      toast.error(message); // 🔴 SHOW ERROR
    }
  };

  useEffect(() => {
    loadPageOptions();
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">
        {initialData ? "Edit Blog" : "Create New Blog"}
      </h2>

      {/* Title + Slug */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label>Title</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Blog title"
          />
        </div>
        <div>
          <Label>Blog URL(Slug)</Label>
          <Input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="blog-slug"
          />
        </div>
      </div>
      <div>
        <Label>Author</Label>
        <Input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Blog Author"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label>Short Summary(Excerpt)</Label>
          <Textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Blog excerpt"
          />
        </div>
      </div>
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> */}

      {/* Main Image */}
      {/* <div>
        <Label>Upload Image</Label>
        <Input type="file" accept="image/*" onChange={handleFileChange} />
        {image && (
          <img
            src={image}
            alt="Preview"
            className="mt-2 rounded-md shadow-sm max-h-60 object-cover"
          />
        )}
      </div> */}
      <Card>
        <CardHeader>
          <CardTitle>Featured Image</CardTitle>
          <CardDescription>
            Upload the main image shown on blog cards and detail pages.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Input type="file" accept="image/*" onChange={handleFileChange} />
          <p className="text-sm text-muted-foreground mt-2">
            Recommended: 1200 × 630px • JPG, PNG
          </p>

          {image && (
            <img
              src={image}
              alt="Preview"
              className="mt-4 rounded-lg border max-h-60"
            />
          )}
        </CardContent>
      </Card>

      {/* Short Description */}
      <div>
        <Label>Blog Description</Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Long Description */}
      <div>
        <Label>Full Blog Content(Editor)</Label>
        <div className="border rounded-md overflow-hidden">
          <JoditEditor
            ref={editor}
            value={longDescription}
            config={editorConfig}
            onBlur={(newContent) => setLongDescription(newContent)}
          />
        </div>
      </div>

      {/* Read time + date */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <Label>Estimated Read Time (minutes)</Label>
          <Input
            type="number"
            value={readTime}
            onChange={(e) => setReadTime(Number(e.target.value))}
          />
        </div>
        <div>
          <Label>Publish Date</Label>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div>
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            placeholder="Blog title"
          />
          <Label>Featured Blog</Label>
        </div>
      </div>

      {/* BLOG VISIBLITY */}
      {/* <div className="border-t pt-6 space-y-4"> */}
      <Card>
        <CardHeader>
          <CardTitle>Blog Visibility</CardTitle>
          <CardDescription>
            Control where this blog will appear.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Homepage Section */}
          <div className="border rounded-lg p-4 space-y-4">
            <h4 className="font-medium">Homepage Visibility</h4>

            <div className="flex items-center gap-2">
              <Checkbox
                checked={showOnHomepage}
                onCheckedChange={(v) => setShowHomepage(!!v)}
              />
              <Label>Show on Homepage</Label>
            </div>

            {showOnHomepage && (
              <div>
                <Label>Display Order</Label>
                <Input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                />
              </div>
            )}
          </div>

          {/* Course Pages */}
          <div className="border rounded-lg p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-blue-500" />
              <h4 className="font-medium">Course Page Visibility</h4>
            </div>

            <p className="text-sm text-muted-foreground">
              Select course pages where this blog should appear.
            </p>

            <p className="text-sm text-muted-foreground mb-2">
              Choose the main program where this blog should appear.
            </p>
            <Label>Program</Label>

            <select
              value={selectedProgram}
              onChange={(e) => {
                setSelectedProgram(e.target.value);

                // reset lower levels
                setSelectedSubprograms([]);
                setSelectedTypes([]);
              }}
            >
              <option value="">Select Program</option>

              {pageOptions.programs.map((program: any) => (
                <option key={program.slug} value={program.slug}>
                  {program.title}
                </option>
              ))}
            </select>
            <Label>Subprograms</Label>
            {selectedProgram && (
              <>
                <Label>Sub Programs</Label>

                <p className="text-sm text-muted-foreground mb-2">
                  Select one or more sub-programs.
                </p>

                <select
                  multiple
                  value={selectedSubprograms}
                  onChange={(e) =>
                    setSelectedSubprograms(
                      Array.from(
                        e.target.selectedOptions,
                        (option) => option.value,
                      ),
                    )
                  }
                  className="w-full border rounded-md p-2 min-h-[120px]"
                >
                  {currentProgram?.subprograms?.map((sub) => (
                    <option key={sub.slug} value={sub.slug}>
                      {sub.title}
                    </option>
                  ))}
                </select>
              </>
            )}

            {/* <select
          multiple
          value={selectedTypes}
          onChange={(e) =>
            setSelectedTypes(
              Array.from(e.target.selectedOptions, (option) => option.value),
            )
          }
        >
          {availableTypes.map((type: any) => (
            <option key={type.slug} value={type.slug}>
              {type.title}
            </option>
          ))}
        </select> */}
            {/* <Label>Types</Label> */}
            {selectedSubprograms.length > 0 && (
              <>
                <Label>Course Types</Label>

                <p className="text-sm text-muted-foreground mb-2">
                  Select where this blog should appear.
                </p>

                <select
                  multiple
                  value={selectedTypes}
                  onChange={(e) =>
                    setSelectedTypes(
                      Array.from(
                        e.target.selectedOptions,
                        (option) => option.value,
                      ),
                    )
                  }
                  className="w-full border rounded-md p-2 min-h-[120px]"
                >
                  {availableTypes.map((type) => (
                    <option key={type.slug} value={type.slug}>
                      {type.title}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* SEO */}

      <div className="border-t pt-6 space-y-4">
        <Accordion type="single" collapsible>
          <AccordionItem value="seo">
            <AccordionTrigger>
              <h3 className="text-lg font-medium text-gray-700">
                SEO Settings
              </h3>
            </AccordionTrigger>
            <AccordionContent>
              <div>
                <Label>Meta Title</Label>
                <span className="text-xs text-muted-foreground">
                  {metaTitle.length}/60
                </span>
                <Input
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>
              <div>
                <Label>Meta Description</Label>
                <span className="text-xs text-muted-foreground">
                  {metaDescription.length}/160
                </span>
                <Textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>
              <div>
                <Label>Meta Keywords</Label>
                <Input
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSubmit}>
          {initialData ? "Update Blog" : "Create Blog"}
        </Button>
      </div>
    </div>
  );
}
