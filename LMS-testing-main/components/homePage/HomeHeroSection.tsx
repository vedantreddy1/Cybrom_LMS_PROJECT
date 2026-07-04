"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { toast } from "sonner";

import { ContainerScroll } from "../ui/container-scroll-animation";
import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";

type Hero = {
  bgImage: { url: string };
  logoImage: { url: string };
  highlightText: string;
  title: string;
  content: string;
  buttonText: string;
};

export default function HomeHeroSection({
  data,
  loading = false,
}: {
  data?: Hero;
  loading?: boolean;
}) {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitRegisterForm(formData);
      if (res.success) {
        toast.success(res.message || "Form submitted successfully!");
        setFormData({ name: "", email: "", mobile: "", branch: "", message: "", courseInterest: "Hero Form", website: "" });
      } else {
        toast.error(res.error || "Something went wrong");
      }
    } catch (err: any) {
      toast.error(err.message || "Error submitting form");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gray-900">
        <div className="relative z-10 max-w-5xl mx-auto px-6 space-y-6">
          <Skeleton className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full" />
          <Skeleton className="w-48 md:w-[300px] h-10 md:h-12 mx-auto rounded-full" />
          <Skeleton className="w-3/4 h-10 md:h-16 mx-auto mt-6 rounded-lg" />
          <Skeleton className="w-2/3 h-6 mx-auto mt-4 rounded-lg" />
          <Skeleton className="w-32 md:w-40 h-10 md:h-12 mx-auto mt-6 rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="flex flex-col w-full bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] overflow-hidden">

        <ContainerScroll
          titleComponent={
            <div className="pt-[25vh] sm:pt-16 flex flex-col items-center text-center px-4">
              <h1 className="text-white font-semibold leading-tight
          text-[1.4rem] sm:text-[2rem] md:text-[3rem] lg:text-[3.5rem]">
                Central India’s No.1 
              </h1>

              <span className="block font-bold text-[#FFD580] mt-2 leading-tight
          text-[1.8rem] sm:text-[2.5rem] md:text-[3.8rem] lg:text-[4.2rem]" role="text">
                Job-Oriented Training Institute
              </span>
            </div>
          }
        >
          <section className="relative w-full flex flex-col justify-end overflow-hidden">


            <div className="w-full aspect-video relative overflow-hidden rounded-2xl ">
              <video
                src="/videos/cybromhero.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>


            {/* BOTTOM CONTACT US BUTTON */}
            <div className="absolute bottom-6 sm:bottom-10 w-full flex justify-center z-10">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="
                bg-[#C34100] text-white rounded-xl font-bold shadow-lg
                text-sm sm:text-base md:text-lg
                px-5 sm:px-7 md:px-9
                py-2.5 sm:py-3.5 md:py-4
                w-[150px] sm:w-auto
                hover:bg-[#ff7a1f] transition-all duration-200
              "
                  >
                    Contact Us
                  </Button>
                </DialogTrigger>

                <DialogContent
                  className="
              backdrop-blur-md bg-black/70 border border-white/20
              rounded-2xl
              w-[92%] sm:max-w-lg p-4 sm:p-6 md:p-7
              mx-auto
              max-h-[90vh] overflow-y-auto
            "
                >
                  {/* Form Header */}
                  <DialogHeader>
                    <DialogTitle className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                      Inquiry Form
                    </DialogTitle>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1">
                      Please fill out the form below and we’ll reach you shortly.
                    </p>
                  </DialogHeader>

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
                        <option value="" className="text-black">Select Branch</option>
                        <option value="Indrapuri" className="text-black">Indrapuri</option>
                        <option value="MP Nagar" className="text-black">MP Nagar</option>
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

                </DialogContent>
              </Dialog>
            </div>
          </section>
        </ContainerScroll>
      </div>



    </>
  );
}
