"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";
import HighlightComp from "@/components/HighlightComp";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";

type RecognizeFormData = {

  maintitle?: string;
  highlightWord?: string;
  subtitle?: string;
  logo: { logo?: string }[];
  title?: string;
  description?: string;
  button?: string;
  buttonlink?: string;
  certificate?: string;
  seal?: string;
  bgimage?: string;
  cards: {
    icon?: string;
    title?: string;
    description?: string;
    bgcolor?: string;
  }[];
  otherrecognizetitle?: string;
  companylogos: { logo?: string }[];
};

export default function RecognizedByClient({ data }: { data: RecognizeFormData | null }) {
  const [loading, setLoading] = useState(!data);

  useEffect(() => {
    if (data) setLoading(false);
  }, [data]);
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
const [open, setOpen] = useState(false);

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
        setOpen(false);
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
      <section className="px-6 py-12 space-y-8">
        <div className="text-center space-y-3">
          <Skeleton className="h-8 w-64 mx-auto" />
          <Skeleton className="h-6 w-48 mx-auto" />
        </div>

        <div className="relative rounded-xl w-full min-h-[65vh] bg-gray-200 flex items-center justify-center">
          <div className="z-10 flex flex-col lg:flex-row items-center justify-between gap-8 w-full px-8">
            <div className="w-full lg:w-1/2 space-y-4">
              <div className="flex gap-3">
                <Skeleton className="h-16 w-16 rounded-md" />
                <Skeleton className="h-16 w-16 rounded-md" />
              </div>
              <Skeleton className="h-10 w-72" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-40 rounded-lg" />
            </div>
            <div className="w-full lg:w-1/2 flex justify-center">
              <Skeleton className="h-72 w-96 rounded-lg" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-40 w-full rounded-xl" />
          ))}
        </div>

        <div className="text-center">
          <Skeleton className="h-7 w-60 mx-auto mb-6" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-20 w-40 mx-auto" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className=" ">
        {/* Titles */}
        {/* <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
            <span >

              <HighlightComp
                title={data?.maintitle || ""}
                highlight={data?.highlightWord || ""}
                color="#FF7A1F"
              />
            </span>

          </h2>
          <p className="text-center justify-center text-[24px] font-['Montserrat'] tracking-wide">
            {data?.subtitle}
          </p>
        </section> */}

        {/* Header */}
        <header
          className="relative min-h-[78vh] bg-cover bg-center bg-no-repeat overflow-hidden"
          style={{
            backgroundImage: `url(${data?.bgimage})`,
          }}
        >
          <div className="relative z-10 px-6  lg:px-16 flex flex-col lg:flex-row items-start lg:items-center text-center lg:text-left h-full py-24">
            {/* Left */}
            <section className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start gap-6">
              <figure className="flex flex-wrap items-center gap-3 mt-2">
                {data?.logo?.map((item, index) => (
                  <div key={index}>
                    <Image
                      loading="lazy"
                      src={item?.logo || ""}
                      alt="Preview"
                      width={150}
                      height={150}
                      className="rounded-md object-contain"
                    />
                  </div>
                ))}
              </figure>
              <h2 className="text-center text-amber-500 text-5xl font-bold tracking-wide">
                {data?.title}
              </h2>
              <section className="text-base font-semibold text-white leading-relaxed text-center lg:text-left space-y-1">
                {data?.description}
              </section>
              {/* BOTTOM CONTACT US BUTTON */}
              <div>
                <Dialog open={open} onOpenChange={setOpen}>

                  <DialogTrigger asChild>
                    <button 
                    onClick={() => setOpen(true)}
                      className="hidden sm:inline-flex px-4 py-2.5 bg-[#DB5616] rounded-xl hover:brightness-110 cursor-pointer justify-center items-center shadow-[0px_4px_15px_rgba(0,0,0,0.15),inset_0px_4px_4px_rgba(255,255,255,0.35),inset_0px_-4px_4px_rgba(0,0,0,0.3)] text-white text-base font-bold leading-normal transition-all duration-200 ease-in-out active:translate-y-[2px]"
                    >
                      {data?.button}
                    </button>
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

            {/* Right */}
            <aside className="w-full lg:w-1/2 flex justify-center items-start mt-10 lg:mt-0">
              <div className="relative w-full max-w-[600px] rounded-lg shadow-lg flex justify-center items-center">

                {/* Certificate Image */}
                {data?.certificate && (
                  <div className="relative w-full h-[350px] md:h-[400px]">
                    <Image
                      loading="lazy"
                      src={data.certificate}
                      alt="Certificate Preview"
                      fill
                      className="object-contain rounded-lg"
                    />
                  </div>
                )}

                {/* Seal (Top Left Corner - Fixed) */}
                {/* {data?.seal && (
                  <Image
                    loading="lazy"
                    src={data.seal}
                    alt="Seal Badge"
                    width={120}
                    height={120}
                    className="absolute top-14 left-20 -translate-x-1/2 -translate-y-1/2 rounded-full  z-10"
                  />
                )} */}
              </div>
            </aside>


          </div>
        </header>

        {/* Cards */}
        <section className="relative z-10 mt-10 md:mt-10 lg:pr-16">

          {/* Desktop → flex right | Mobile → normal grid */}
          <div className="lg:flex lg:justify-end">

            <div className="
      grid 
      grid-cols-2       /* mobile = 2 per row */
      sm:grid-cols-2
      md:grid-cols-2
      lg:grid-cols-4    /* desktop = 4 per row */
      gap-4 sm:gap-6 md:gap-8
      lg:-mt-28
    ">
              {data?.cards?.map((item, idx) => (
                <motion.article
                  key={idx}
                  className="rounded-2xl h-40 sm:h-48 md:h-64 shadow-lg p-4 sm:p-5 text-white w-full md:w-64 text-center relative overflow-hidden"
                  style={{ backgroundColor: item?.bgcolor }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-4 border-transparent"
                    whileHover={{ borderColor: '#ffffff' }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative z-10 flex flex-col items-center justify-center h-full">
                    <Image
                      loading="lazy"
                      src={item.icon || ''}
                      alt={item.title || ''}
                      width={40}
                      height={40}
                      className="mx-auto mb-2 sm:mb-3"
                    />
                    <h2 className="text-base sm:text-lg font-bold">{item.title}</h2>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>

          </div>
        </section>


      </div>


      {/* Partner Logos */}
      <section className=" z-10 mt-12 px-4 my-3">
        <h2 className="text-center text-3xl font-bold my-6">
          {data?.otherrecognizetitle || "Other Recognition"}
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {data?.companylogos?.map((logo, i) => (
            <figure key={i} className="flex justify-center items-center">
              <Image
                src={logo?.logo || `/images/${logo}`}
                alt={`Partner logo ${i + 1}`}
                width={176}
                height={80}
                className="w-28 sm:w-32 md:w-40 lg:w-44 h-auto"
              />
            </figure>
          ))}
        </div>
      </section>


    </>
  );
}
