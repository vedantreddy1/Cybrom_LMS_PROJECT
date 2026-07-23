"use client";

import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackgroundGradient } from "../ui/background-gradient";
import { TextAnimate } from "../ui/text-animate";
import {  ConfettiRef } from "../ui/confetti";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import dynamic from "next/dynamic";
const Confetti = dynamic(
  () => import("../ui/confetti").then((m) => m.Confetti),
  { ssr: false },
);

interface HomepageContent {
  seoTitle: string;
  seoDescription: string;
  highlights: { count: string; label: string }[];
  features: string[];
  certificationNote?: string;
}

interface HeroPageProps {
  homepageContent: HomepageContent | null;
  slug: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  contact?: string;
  branch?: string;
}

export default function HeroPage({ homepageContent, slug }: HeroPageProps) {
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [branchValue, setBranchValue] = useState("");
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    if (!homepageContent) toast.error("Failed to load homepage content.");
  }, [homepageContent]);

  if (!homepageContent)
    return (
      <p className="text-center py-16 text-gray-500">Loading homepage...</p>
    );

  const handleFieldChange = (field: string, value: string) => {
    setFormErrors((prev) => {
      const newErrors = { ...prev };
      if (!value.trim()) newErrors[field as keyof FormErrors] = "Required field";
      else delete newErrors[field as keyof FormErrors];
      return newErrors;
    });
    if (field === "branch") setBranchValue(value);
  };

  const validateForm = (form: HTMLFormElement) => {
    const errors: FormErrors = {};
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim();
    const contact = (form.elements.namedItem("contact") as HTMLInputElement)?.value.trim();
    const branch = branchValue;
    if (!name) errors.name = "Required field";
    if (!email) errors.email = "Required field";
    if (!contact) errors.contact = "Required field";
    if (!branch) errors.branch = "Required field";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form)) {
      toast.error("Please fill all required fields!");
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      contact: formData.get("contact") as string,
      branch: branchValue,
      courseInterest: slug || "",
      website: formData.get("website") as string,
    };

    try {
      const res = await fetch("/api/firstpage/registerform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        form.reset();
        setFormErrors({});
        setBranchValue("");
        confettiRef.current?.fire({ particleCount: 150, spread: 60 });
      } else toast.error(data.message);
    } catch {
      toast.error("Something went wrong!");
    }
  };

  return (
    <main className="relative w-full bg-gray-950 text-white overflow-hidden">
      {/* HERO SECTION */}
      <section
        className="relative grid grid-cols-1 lg:grid-cols-2 items-center min-h-[90vh] px-4 sm:px-8 lg:px-16 py-12 lg:py-16 gap-6"
        aria-labelledby="hero-heading"
      >
        {/* Background image */}
        <Image
          src="/images/herofistpage.webp"
          alt="Hero Image"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="absolute inset-0 object-cover opacity-30"
        />

        {/* LEFT CONTENT */}
        <article className="relative z-10 flex flex-col gap-4 sm:gap-6">
          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white"
          >
            <TextAnimate animation="blurIn">
              {homepageContent.seoTitle}
            </TextAnimate>
          </h1>

          <h2 className="text-lg sm:text-xl font-semibold text-[#DB5616]">
            <LayoutTextFlip
              text=""
              words={homepageContent?.features ?? ["Loading..."]}
            />
          </h2>

          <p className="text-base sm:text-lg text-gray-200 max-w-2xl">
            {homepageContent.seoDescription}
          </p>

          {/* Highlights (hidden on contact for speed) */}
          {homepageContent.highlights?.length > 0 && (
            <ul
              aria-label="Key highlights"
              className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4 bg-gradient-to-br from-gray-800 to-slate-700 rounded-2xl shadow-inner py-4"
            >
              {homepageContent.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex flex-col items-center justify-center text-center"
                >
                  <h3 className="text-2xl font-bold text-white">{item.count}</h3>
                  <p className="text-sm text-gray-300 mt-1">{item.label}</p>
                </li>
              ))}
            </ul>
          )}
        </article>

        {/* RIGHT FORM */}
        <aside className="relative z-10 flex justify-center">
          <BackgroundGradient className="rounded-2xl p-[3px] dark:bg-zinc-900">
            <Card className="w-full max-w-md rounded-2xl shadow-lg">
              <form onSubmit={handleSubmit} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-center text-xl font-bold">
                    Book an Enquiry <span className="text-[#DB5616]">Now</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4">
                  {/* Name */}
                  <label className="grid gap-1">
                    <span className="text-sm font-medium">Name</span>
                    <input
                      name="name"
                      placeholder="John Doe"
                      onBlur={(e) =>
                        handleFieldChange("name", e.currentTarget.value)
                      }
                      className={`w-full border px-3 py-2 text-sm rounded-md focus:ring-2 focus:ring-[#557CD9] ${formErrors.name ? "border-red-500" : "border-gray-300"
                        }`}
                    />
                    {formErrors.name && (
                      <span className="text-xs text-red-500">
                        {formErrors.name}
                      </span>
                    )}
                  </label>

                  {/* contact */}
                  <label className="grid gap-1">
                    <span className="text-sm font-medium">contact</span>
                    <div
                      className={`flex items-center border rounded-md px-2 py-2 ${formErrors.contact
                          ? "border-red-500"
                          : "border-gray-300"
                        } focus-within:ring-2 focus-within:ring-[#557CD9]`}
                    >
                      <span className="text-sm text-gray-500 select-none">
                        +91
                      </span>
                      <input
                        name="contact"
                        placeholder="9876543210"
                        onBlur={(e) =>
                          handleFieldChange("contact", e.currentTarget.value)
                        }
                        className="ml-3 flex-1 border-none outline-none text-sm bg-transparent"
                      />
                    </div>
                    {formErrors.contact && (
                      <span className="text-xs text-red-500">
                        {formErrors.contact}
                      </span>
                    )}
                  </label>

                  {/* Branch */}
                  <label className="grid gap-1">
                    <span className="text-sm font-medium">Branch</span>
                    <Select
                      value={branchValue || undefined}
                      onValueChange={(value) =>
                        handleFieldChange("branch", value)
                      }
                    >
                      <SelectTrigger className="w-full border px-3 py-2 rounded-md">
                        <SelectValue placeholder="Choose Center" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="Indrapuri">Indrapuri</SelectItem>
                          <SelectItem value="MP Nagar">MP Nagar</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {formErrors.branch && (
                      <span className="text-xs text-red-500">
                        {formErrors.branch}
                      </span>
                    )}
                  </label>

                  {/* Email */}
                  <label className="grid gap-1">
                    <span className="text-sm font-medium">Email</span>
                    <input
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      onBlur={(e) =>
                        handleFieldChange("email", e.currentTarget.value)
                      }
                      className={`w-full border px-3 py-2 text-sm rounded-md focus:ring-2 focus:ring-[#557CD9] ${formErrors.email ? "border-red-500" : "border-gray-300"
                        }`}
                    />
                    {formErrors.email && (
                      <span className="text-xs text-red-500">
                        {formErrors.email}
                      </span>
                    )}
                  </label>
                <input
  type="text"
  name="website"
  tabIndex={-1}
  autoComplete="off"
  className="hidden"
/>

                </CardContent>

                <CardFooter className="flex flex-col gap-3 mt-4">
                  <button
                    type="submit"
                    className="w-full px-4 py-2.5 bg-[#DB5616] text-white rounded-xl hover:brightness-110 shadow-lg"
                  >
                    Sign Up
                  </button>

                  <p className="text-xs text-gray-500 text-left leading-snug">
                    I authorize Cybrom to contact me with updates & offers via
                    Email/SMS/Whatsapp/Call. I agree to the Privacy Policy & Terms.
                  </p>
                </CardFooter>
              </form>
            </Card>
          </BackgroundGradient>
        </aside>
      </section>
    </main>
  );
}
