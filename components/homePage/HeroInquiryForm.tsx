"use client";

import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";


export default function HeroInquiryForm() {
     const [formData, setFormData] = useState({
       name: "",
       email: "",
       mobile: "",
       branch: "",
       message: "",
       courseInterest: "Hero Form",
       website: "", // honeypot field
     });

     const [submitting, setSubmitting] = useState(false);

    const handleChange = (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setSubmitting(true);
      try {
        const res = await submitRegisterForm(formData);
        if (res.success) {
          toast.success(res.message || "Form submitted successfully!");
          setFormData({
            name: "",
            email: "",
            mobile: "",
            branch: "",
            message: "",
            courseInterest: "Hero Form",
            website: "",
          });
        } else {
          toast.error(res.error || "Something went wrong");
        }
      } catch (err: any) {
        toast.error(err.message || "Error submitting form");
      } finally {
        setSubmitting(false);
      }
    };

  return (
    <div>
      {/* FORM */}
      <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
            Name
          </label>
          <Input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
            Email
          </label>
          <Input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
          />
        </div>

        {/* Mobile (10 digits only) */}
        <div>
          <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
            Mobile Number
          </label>
          <Input
            type="text"
            name="mobile"
            placeholder="10 digit mobile number"
            value={formData.mobile}
            inputMode="numeric"
            maxLength={10}
            pattern="[0-9]{10}"
            onChange={(e) =>
              setFormData({
                ...formData,
                mobile: e.target.value.replace(/\D/g, ""),
              })
            }
            required
            className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
          />
        </div>

        {/* Branch */}
        <div>
          <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
            Branch
          </label>
          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            required
            className="w-full rounded-md px-3 py-2 bg-white/10 text-white focus:ring-2 focus:ring-[#FFD580] text-sm sm:text-base"
          >
            <option value="" className="text-black">
              Select Branch
            </option>
            <option value="Indrapuri" className="text-black">
              Indrapuri
            </option>
            <option value="MP Nagar" className="text-black">
              MP Nagar
            </option>
          </select>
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

        {/* Message */}
        <div>
          <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-lg p-3 bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] text-sm"
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#C34100] hover:bg-[#ff7a1f] rounded-xl text-white font-bold text-sm sm:text-base py-3 sm:py-4"
        >
          {submitting ? "Submitting..." : "Submit Inquiry"}
        </Button>
      </form>
      ;
    </div>
  );
}
