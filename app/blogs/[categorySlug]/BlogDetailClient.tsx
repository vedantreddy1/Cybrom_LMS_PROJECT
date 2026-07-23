"use client";

import BlogCourse from "@/components/homePage/BlogCourse";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitRegisterForm } from "./registerForm";
import { toast } from "sonner";

export interface PageProps {
  blog: any;
  courseInterest: string;
  relatedBlogs?: any[];
}

export default function BlogDetailClient({
  blog,
  courseInterest,
  relatedBlogs = [],
}: PageProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    branch: "",
    email: "",
    courseInterest: courseInterest || "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    branch: "",
    email: "",
    message: "",
  });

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
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // -------------------------
  // SUBMIT WITH SONNER TOAST
  // -------------------------
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await submitRegisterForm(formData);
    if (res.success === true) {
      toast.success("Form Submitted Successfully!");
      setFormData({
        name: "",
        mobile: "",
        branch: "",
        email: "",
        courseInterest: courseInterest || "",
        message: "",
      });
    } else {
      toast.error(res.error || "Something went wrong");
    }
  };

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-md my-6">
        <button
          onClick={() => router.back()}
          className="mb-4 px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
        >
          Back
        </button>

        <div className="w-3/4 h-8 bg-gray-200 rounded-md mb-4 animate-pulse" />
        <div className="w-full h-96 bg-gray-200 rounded-md mb-4 animate-pulse" />
        <div className="w-3/4 h-6 bg-gray-200 rounded-md mb-4 animate-pulse" />
        <div className="w-full h-48 bg-gray-200 rounded-md animate-pulse" />
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT BLOG CONTENT */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md p-6">
            {/* Breadcrumbs */}
            <nav className="text-sm text-gray-500 mb-10 flex flex-wrap space-x-2 ">
              <span
                onClick={() => router.push("/")}
                className="cursor-pointer hover:text-indigo-600"
              >
                Home
              </span>
              <span>/</span>

              <span
                onClick={() => router.push("/blogs")}
                className="cursor-pointer hover:text-indigo-600"
              >
                Blogs
              </span>
              <span>/</span>

              {blog.category && (
                <>
                  <span
                    onClick={() =>
                      router.push(`/blogs/category/${blog.category.slug}`)
                    }
                    className="cursor-pointer hover:text-indigo-600"
                  >
                    {blog.category.name}
                  </span>
                  <span>/</span>
                </>
              )}

              <span className="text-gray-800 font-medium">{blog.title}</span>
            </nav>

            <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <span>By {blog.author || "Cybrom Team"}</span>

              <span>
                {new Date(blog.createdAt || blog.date).toLocaleDateString()}
              </span>

              <span>{blog.readTime} min read</span>

              {blog.isFeatured && (
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                  Featured
                </span>
              )}
            </div>

            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full max-h-96 object-cover rounded-md mb-4"
              />
            )}

            {/* <p className="mb-4">{blog.description}</p> */}
            <p className="text-lg text-gray-600 mb-6">
              {blog.excerpt || blog.description}
            </p>

            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: blog.longDescription }}
            />
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="hidden lg:block">
          <div className="sticky top-24">
            {/* <div className="bg-gray-800 shadow-md rounded-xl p-6 border"> */}
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-[#DB5616] to-orange-500 p-5 text-white">
                <h2 className="text-xl font-bold">🚀 Start Your IT Career</h2>

                <p className="text-sm mt-1 opacity-90">
                  Free Career Guidance & Placement Support
                </p>
              </div>
              <div className="grid grid-cols-3 text-center border-b">
                <div className="py-3">
                  <p className="font-bold text-[#DB5616]">10K+</p>
                  <p className="text-xs text-gray-500">Students</p>
                </div>

                <div className="py-3 border-x">
                  <p className="font-bold text-[#DB5616]">1200+</p>
                  <p className="text-xs text-gray-500">Placed</p>
                </div>

                <div className="py-3">
                  <p className="font-bold text-[#DB5616]">15+</p>
                  <p className="text-xs text-gray-500">Years</p>
                </div>
              </div>
              {/* <h2 className="text-xl text-center font-bold mb-4 text-gray-800">
                Get In Touch with Us
              </h2> */}

              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                {/* NAME */}
                <div>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full border rounded-xl px-4 py-2 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs">{errors.name}</p>
                  )}
                </div>

                {/* MOBILE */}
                <div>
                  <div
                    className={`flex items-center border rounded-xl px-2 py-2 bg-white ${
                      errors.mobile ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <span className="text-gray-500 text-sm">+91</span>
                    <input
                      name="mobile"
                      type="tel"
                      placeholder="9876543210"
                      value={formData.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="ml-2 flex-1 outline-none"
                    />
                  </div>
                  {errors.mobile && (
                    <p className="text-red-500 text-xs">{errors.mobile}</p>
                  )}
                </div>

                {/* BRANCH */}
                <div>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full border rounded-xl px-4 py-2 bg-white ${
                      errors.branch ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select Branch</option>
                    <option value="Indrapuri">Indrapuri</option>
                    <option value="MP Nagar">MP Nagar</option>
                  </select>
                  {errors.branch && (
                    <p className="text-red-500 text-xs">{errors.branch}</p>
                  )}
                </div>

                {/* EMAIL */}
                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full border rounded-xl px-4 py-2 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-600  text-sm mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    // className="w-full border rounded-lg bg-white/10 text-white placeholder:text-gray-400 p-3 focus:ring-2 focus:ring-[#FFD580] text-sm"
                    className="w-full border
border-gray-200
rounded-xl
p-3
bg-white
text-gray-700
placeholder:text-gray-400
focus:ring-2
focus:ring-[#DB5616]
"
                  />
                </div>

                <button
                  type="submit"
                  // className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md"
                  className="
w-full
py-3
rounded-xl
font-semibold
text-white
bg-gradient-to-r
from-[#DB5616]
to-orange-500
hover:scale-[1.02]
transition-all
shadow-lg
"
                >
                  🔥 Book Free Consultation
                </button>
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    Trusted by 10,000+ students across Madhya Pradesh
                  </p>
                </div>
                <div className="mt-5 bg-orange-50 rounded-xl p-4">
                  <ul className="space-y-2 text-sm">
                    <li>✅ Free Career Counseling</li>
                    <li>✅ Placement Assistance</li>
                    <li>✅ Live Projects</li>
                    <li>✅ Free Demo Class</li>
                  </ul>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED BLOGS */}
      {relatedBlogs.length > 0 && (
        <div className="max-w-7xl mx-auto mt-12 p-6">
          <h2 className="text-2xl font-bold mb-6">Related Blogs</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedBlogs.map((item: any) => (
              <div
                key={item._id}
                onClick={() => router.push(`/blogs/${item.slug}`)}
                className="cursor-pointer bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  {item.isFeatured && (
                    <span className="text-xs text-blue-600 font-medium">
                      Featured
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {/* {item.description} */}
                    {item.excerpt || item.description}
                  </p>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {item.author || "Cybrom Team"} • {item.readTime} min read
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto p-6">
        <BlogCourse />
      </div>
    </>
  );
}
