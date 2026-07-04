"use client";

import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";
import { useState } from "react";
import { toast } from "sonner";

export default function BlogDetailClient() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    branch: "",
    email: "",
    courseInterest: "blog-inquiry",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    branch: "",
    email: "",

  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        return value.trim() === "" ? "Name is required" : "";
      case "mobile":
        return value.trim() === "" ? "Mobile is required" : "";
      case "branch":
        return value === "" ? "Branch is required" : "";
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? "Invalid email address" : "";
      default:
        return "";
    }
  };

  const handleBlur = (e: any) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await submitRegisterForm(formData);

    setLoading(false);

    if (res.success) {
      toast.success("Form submitted successfully!");

      setFormData({ name: "", mobile: "", branch: "", email: "", courseInterest: "blog-inquiry", message: "" });
      setErrors({ name: "", mobile: "", branch: "", email: "" });
    } else {
      toast.error(res.error || "Something went wrong");
    }
  };
  // Add this function inside your component
const isFormValid = () => {
  // Check if there are any errors
  const hasErrors = Object.values(errors).some((err) => err !== "");
  // Check if required fields are filled
  const hasEmptyFields = !formData.name || !formData.mobile || !formData.branch || !formData.email;
  return !hasErrors && !hasEmptyFields;
};


return (
 <div className="max-w-7xl mx-auto px-6 py-12">
  <div className="bg-white shadow-xl border border-gray-200 rounded-3xl p-8 lg:p-12">
    
    {/* Heading */}
    <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-center mb-12 tracking-tight">
      Get More Information
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

      {/* LEFT SIDE */}
      <div className="space-y-10">

        {/* Highlight Box */}
        <div className="bg-gradient-to-br from-[#DB5616] to-orange-600 text-white p-6 rounded-3xl shadow-md">
          <h3 className="text-xl lg:text-2xl font-semibold leading-tight">
            Build Your IT Career With Industry Experts
          </h3>
          <p className="text-sm lg:text-base mt-2 opacity-90">
            Learn from mentors, work on projects & get placement support.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-[#DB5616] font-bold text-2xl lg:text-3xl">10K+</p>
            <p className="text-gray-600 text-sm lg:text-base">Students</p>
          </div>
          <div>
            <p className="text-[#DB5616] font-bold text-2xl lg:text-3xl">1200+</p>
            <p className="text-gray-600 text-sm lg:text-base">Placements</p>
          </div>
          <div>
            <p className="text-[#DB5616] font-bold text-2xl lg:text-3xl">15+</p>
            <p className="text-gray-600 text-sm lg:text-base">Years</p>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-2 gap-6">
          {[
            { icon: "📞", label: "Call Us", value: "+91 98765 43210", bg: "bg-[#FFEDD5]" },
            { icon: "✉️", label: "Email", value: "support@cybrom.com", bg: "bg-[#FEF3C7]" },
            { icon: "📍", label: "MP Nagar", value: "Zone 2, Bhopal", bg: "bg-[#E0F2FE]" },
            { icon: "🏫", label: "Indrapuri", value: "C-Sector, Bhopal", bg: "bg-[#FEE2E2]" },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`${item.bg} p-3 rounded-xl shadow-sm text-xl`}>{item.icon}</div>
              <div>
                <p className="text-gray-500 text-xs lg:text-sm">{item.label}</p>
                <p className="font-medium text-gray-800 text-sm lg:text-base">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-[#FFF7F3] p-5 rounded-2xl border border-[#FCD9C0] text-gray-700 shadow-sm">
          <p className="font-semibold text-base mb-3">Why Students Choose Us</p>
          <ul className="space-y-2 list-disc list-inside text-sm lg:text-base">
            <li>Career-oriented training</li>
            <li>Industry-ready curriculum</li>
            <li>100% Placement Assistance</li>
            <li>Free Demo Classes</li>
            <li>Live Projects & Internship</li>
          </ul>
        </div>

      </div>

      {/* RIGHT SIDE FORM */}
      <div className="bg-white shadow-lg border border-gray-200 rounded-3xl p-8 flex flex-col justify-between">
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}
          <div className="flex flex-col">
            <label htmlFor="name" className="text-gray-700 font-medium text-sm mb-1">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#DB5616]
                ${errors.name ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* MOBILE */}
          <div className="flex flex-col">
            <label htmlFor="mobile" className="text-gray-700 font-medium text-sm mb-1">Mobile Number *</label>
            <input
              id="mobile"
              name="mobile"
              type="number"
              placeholder="Enter your mobile number"
              value={formData.mobile}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#DB5616]
                ${errors.mobile ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
          </div>

          {/* BRANCH */}
          <div className="flex flex-col">
            <label htmlFor="branch" className="text-gray-700 font-medium text-sm mb-1">Branch *</label>
            <select
              id="branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#DB5616]
                ${errors.branch ? "border-red-500" : "border-gray-300"}`}
            >
              <option value="">Select Branch</option>
              <option value="Indrapuri">Indrapuri</option>
              <option value="MP Nagar">MP Nagar</option>
            </select>
            {errors.branch && <p className="text-red-500 text-xs mt-1">{errors.branch}</p>}
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-700 font-medium text-sm mb-1">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full border rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#DB5616]
                ${errors.email ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* MESSAGE */}
          <div className="flex flex-col">
            <label htmlFor="message" className="text-gray-700 font-medium text-sm mb-1">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#DB5616]"
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading || !isFormValid()}
            className={`w-full bg-[#DB5616] hover:bg-orange-600 text-white py-3 rounded-xl text-sm font-semibold transition-all
              ${loading || !isFormValid() ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {loading ? "Submitting..." : "Submit Form"}
          </button>

        </form>

        {/* Disclaimer */}
        <div className="mt-4 bg-[#FFF7F3] border border-[#FCD9C0] p-3 rounded-xl text-[11px] text-gray-700 leading-relaxed">
          <p className="font-semibold mb-1">Disclaimer:</p>
          <p>
            By submitting this form, you agree to be contacted by our team via call, SMS, or email
            regarding courses, offers, and career programs. Your information will not be shared.
          </p>
        </div>

      </div>

    </div>
  </div>
</div>

);

}
