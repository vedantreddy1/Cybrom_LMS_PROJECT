"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShineBorder } from "./magicui/shine-border";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getHomepageContent } from "@/lib/secondpageapi";
import { TextAnimate } from "./ui/text-animate";
// import Player from "lottie-react";
import animationData from "@/public/lottie/Sphere (2).json";
import GradientText from "./GradientText";
import dynamic from "next/dynamic";

const Player = dynamic(
  () => import("lottie-react"),
  { ssr: false }
);

interface HeroSectionProps {
  title: string;
  description?: string;
  slug: string;
}

type Highlight = {
  count: string;
  label: string;
};


export default function HeroSection({ title, description, slug }: HeroSectionProps) {
  
  if (slug.toLowerCase() === "bca") {
    return null;
  }
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    branch: "",
    email: "",
    courseInterest: slug || "",
    website: "", 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/firstpage/registerform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setFormData({ name: "", contact: "", branch: "", email: "", courseInterest: slug || "" , website: ""});
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!slug) return;

    async function fetchData() {
      const data = await getHomepageContent(slug);
      setContent(data);
      setLoading(false);
    }

    fetchData();
  }, [slug]);

  const [errors, setErrors] = useState({
    name: "",
    contact: "",
    branch: "",
    email: "",
  });

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        return value.trim() === "" ? "Name is required" : "";
      case "contact":
        return value.trim() === "" ? "contact is required" : "";
      case "branch":
        return value === "" ? "Branch is required" : "";
      case "email":
        if (!value) return "Email is required";
        // Simple email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? "Invalid email address" : "";
      default:
        return "";
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };
const formatTitle = (text: string): string[] => {
  if (!text) return [];

  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    // If adding this word stays within the limit, add it
    if ((currentLine + (currentLine ? " " : "") + word).length <= 12) {
      currentLine += (currentLine ? " " : "") + word;
    } else {
      // Push the current line and start a new one with this word
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }

  // Push the last line
  if (currentLine) lines.push(currentLine);

  return lines;
};



  return (
    <>
  <section className="relative w-full h-screen overflow-hidden flex items-center justify-center px-4 sm:px-8 md:px-10 lg:px-12">
  {/* Background Image */}
  <Image
    src="/images/herofistpage_test.svg"
    alt="Background Image"
    fill
    priority
    className="object-cover"
  />

  {/* Content Wrapper */}
  <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center w-full mx-auto py-10 gap-10 lg:gap-0">
    
    {/* LEFT CONTENT */}
    <div className="text-white flex flex-col gap-8 md:gap-10 w-full lg:w-1/2 text-center lg:text-left lg:items-start pt-32 sm:pt-0">
      {/* 👆 Added pt-32 only for contact to push below navbar */}
      
      {!content ? (
        <header className="space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Montserrat'] leading-snug">
            {title}
          </h1>
          {description ? (
            <p className="text-base sm:text-lg text-gray-200 max-w-xl mx-auto lg:mx-0">
              {description}
            </p>
          ) : (
            <div className="animate-pulse h-8 w-3/4 max-w-xl bg-gray-700 rounded-lg mx-auto lg:mx-0" aria-hidden="true" />
          )}
        </header>
      ) : (
        <article className="flex flex-col gap-8">
          {/* Title — always an h1 for SEO, even before client-side content loads */}
          <header className="space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Montserrat'] leading-snug">
              <TextAnimate animation="blurIn">{content.seoTitle || title}</TextAnimate>
            </h1>
          </header>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-200 max-w-xl mx-auto lg:mx-0">
            {content.seoDescription}
          </p>

          {/* Highlights */}
         {content.highlights?.length > 0 && (
  <ul
    className="
      grid 
      grid-cols-2 sm:grid-cols-2 md:grid-cols-4 
      gap-2 sm:gap-4 
      bg-gradient-to-br from-gray-800/70 to-slate-700/60 
      rounded-xl sm:rounded-2xl 
      shadow-inner 
      p-2 sm:p-4
      scale-90 sm:scale-100
    "
  >
    {content.highlights.map(
      (item: { count: string; label: string }, i: number) => (
        <li
          key={i}
          className="
            relative 
            flex flex-col items-center justify-center text-center 
            py-2 sm:py-3
          "
        >
          {i !== content.highlights.length - 1 && (
            <span className="hidden md:block absolute right-0 top-1/4 h-1/2 border-r border-white/30"></span>
          )}
          <h2 className="text-sm sm:text-lg md:text-xl font-bold text-white">
            {item.count}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 mt-1">
            {item.label}
          </p>
        </li>
      )
    )}
  </ul>
)}

        </article>
      )}
    </div>

    {/* RIGHT CONTENT (Circle + Lottie + Glow) */}
    <div className="relative max-sm:-mt-10  flex items-center justify-center w-full lg:w-1/2 h-[36vh] sm:h-[45vh] md:h-[50vh] lg:h-[64vh]">
      {/* BACKGROUND GLOW & CIRCLE */}
      <div className="absolute inset-0  flex items-center justify-center z-10">
        <div className="relative max-sm:w-48 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
          <Image
            src="/images/cercleimg.svg"
            alt="Center Circle"
            fill
            className="relative z-10 object-contain max-sm:scale-150 scale-125 lg:scale-145"
            priority
          />
        </div>
      </div>

      {/* LOTTIE ANIMATION */}
      <div className="relative z-20  w-[60%] sm:w-[55%] md:w-[50%] lg:w-[60%] flex items-center justify-center">
        <Player
          animationData={animationData}
          loop
          autoplay
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* TITLE OVERLAY WITH CIRCULAR BLACK GLOW */}
      <div className="absolute inset-0  flex items-center justify-center z-90">
        <div className="relative flex items-center justify-center">
          <div
            className="absolute rounded-full"
            style={{
              width: "300px",
              height: "300px",
              background:
                "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(8px)",
            }}
          />
          
        </div>
      </div>
       <div className="absolute inset-0  flex items-center justify-center z-90">
        <div className="relative flex items-center justify-center">
          <div
            className="absolute rounded-full"
            style={{
              width: "300px",
              height: "300px",
              background:
                "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)",
              filter: "blur(8px)",
            }}
          />
         <h2 className="relative text-white text-base sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center leading-snug z-10">
  {formatTitle(title).map((line: string, index: number) => (
    <span key={index} className="block">
      <GradientText
  colors={["#ff7a00", "#ff3d3d", "#ff7a00", "#ff3d3d", "#ff7a00"]}
  animationSpeed={1}
  showBorder={false}
  className="custom-class !font-extrabold"
>
  {line}
</GradientText>
      
    </span>
  ))}
</h2>


        </div>
      </div>
    </div>
  </div>
</section>


{/* FORM SECTION (fully responsive) */}
<div className="relative lg:-mt-10 z-20 w-full flex justify-center px-4 sm:px-6">
  <Card className="w-full max-w-6xl sm:max-w-7xl bg-[#0A163E] sm:p-4 rounded-xl border-4 shadow-lg">
    <CardHeader className="leading-none p-0">
      <CardTitle className="text-center text-white text-lg sm:text-xl font-semibold">
        Get In Touch with Us
      </CardTitle>
    </CardHeader>

    <CardContent className="-mt-4">
      <form
        className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-start justify-center"
        id="enquiry-form"
        onSubmit={handleSubmit}
      >
        {/* Input Fields */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 w-full">
          {/* Name */}
          <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[150px]">
            <label htmlFor="name" className="text-white text-sm mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your Full Name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`border rounded-md bg-white px-3 py-2 text-sm w-full ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* contact */}
         {/* contact */}
<div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[150px]">
  <label htmlFor="contact" className="text-white text-sm mb-1">
    Contact <span className="text-red-500">*</span>
  </label>
  <div
    className={`flex items-center bg-white rounded-md px-2 py-2 border w-full ${
      errors.contact ? "border-red-500" : "border-gray-300"
    }`}
  >
    <span className="text-sm text-gray-500 select-none">+91</span>
    <input
      id="contact"
      name="contact"
      type="text"
      placeholder="9876543210"
      value={formData.contact}
      onChange={(e) => {
        // Allow only digits and max 10 digits
        const val = e.target.value.replace(/\D/g, "").slice(0, 10);
        setFormData({ ...formData, contact: val });
      }}
      onBlur={handleBlur}
      className="ml-2 flex-1 border-none outline-none text-sm"
    />
  </div>
  {errors.contact && (
    <p className="text-red-500 text-xs mt-1">{errors.contact}</p>
  )}
</div>


          {/* Branch */}
          <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[150px]">
            <label htmlFor="branch" className="text-white text-sm mb-1">
              Branch <span className="text-red-500">*</span>
            </label>
            <select
              id="branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`border rounded-md bg-white px-3 py-2 text-sm w-full ${
                errors.branch ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="" disabled>
                Select Branch
              </option>
              <option value="Indrapuri">Indrapuri</option>
              <option value="MP Nagar">MP Nagar</option>
            </select>
            {errors.branch && (
              <p className="text-red-500 text-xs mt-1">{errors.branch}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[150px]">
            <label htmlFor="email" className="text-white text-sm mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your Email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`border rounded-md bg-white px-3 py-2 text-sm w-full ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
          {/* Honeypot (bot trap) */}
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    className="hidden"
    value={formData.website || ""}
    onChange={handleChange}
  />
        </div>

        {/* Submit Button */}
        <div className="w-full flex justify-center m-2">
          <button
            type="submit"
            className="w-full sm:w-1/3 bg-[#DB5616] text-white py-2 px-4 rounded-md text-sm font-medium cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </form>
    </CardContent>
  </Card>
</div>


    </>

  );
}
