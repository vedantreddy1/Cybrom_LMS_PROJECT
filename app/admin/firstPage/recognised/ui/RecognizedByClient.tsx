// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "motion/react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { useState, useEffect } from "react";
// import HighlightComp from "@/components/HighlightComp";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { toast } from "sonner";
// import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";

// type RecognizeFormData = {

//   maintitle?: string;
//   highlightWord?: string;
//   subtitle?: string;
//   logo: { logo?: string }[];
//   title?: string;
//   description?: string;
//   button?: string;
//   buttonlink?: string;
//   certificate?: string;
//   seal?: string;
//   bgimage?: string;
//   cards: {
//     icon?: string;
//     title?: string;
//     description?: string;
//     bgcolor?: string;
//   }[];
//   otherrecognizetitle?: string;
//   companylogos: { logo?: string }[];
// };

// export default function RecognizedByClient({ data }: { data: RecognizeFormData | null }) {
//   const [loading, setLoading] = useState(!data);

//   useEffect(() => {
//     if (data) setLoading(false);
//   }, [data]);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//     branch: "",
//     message: "",
//     courseInterest: "Hero Form",
//     website: "", // honeypot field
//   });

//   const [submitting, setSubmitting] = useState(false);
// const [open, setOpen] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const res = await submitRegisterForm(formData);
//       if (res.success) {
        
//         toast.success(res.message || "Form submitted successfully!");
//         setFormData({ name: "", email: "", mobile: "", branch: "", message: "", courseInterest: "Hero Form", website: "" });
//         setOpen(false);
//       } else {
//         toast.error(res.error || "Something went wrong");
//       }
//     } catch (err: any) {
//       toast.error(err.message || "Error submitting form");
//     } finally {
//       setSubmitting(false);
//     }
//   };
//   if (loading) {
//     return (
//       <section className="px-6 py-12 space-y-8">
//         <div className="text-center space-y-3">
//           <Skeleton className="h-8 w-64 mx-auto" />
//           <Skeleton className="h-6 w-48 mx-auto" />
//         </div>

//         <div className="relative rounded-xl w-full min-h-[65vh] bg-gray-200 flex items-center justify-center">
//           <div className="z-10 flex flex-col lg:flex-row items-center justify-between gap-8 w-full px-8">
//             <div className="w-full lg:w-1/2 space-y-4">
//               <div className="flex gap-3">
//                 <Skeleton className="h-16 w-16 rounded-md" />
//                 <Skeleton className="h-16 w-16 rounded-md" />
//               </div>
//               <Skeleton className="h-10 w-72" />
//               <Skeleton className="h-20 w-full" />
//               <Skeleton className="h-10 w-40 rounded-lg" />
//             </div>
//             <div className="w-full lg:w-1/2 flex justify-center">
//               <Skeleton className="h-72 w-96 rounded-lg" />
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-6">
//           {Array.from({ length: 4 }).map((_, idx) => (
//             <Skeleton key={idx} className="h-40 w-full rounded-xl" />
//           ))}
//         </div>

//         <div className="text-center">
//           <Skeleton className="h-7 w-60 mx-auto mb-6" />
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {Array.from({ length: 4 }).map((_, idx) => (
//               <Skeleton key={idx} className="h-20 w-40 mx-auto" />
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <>
//       <div className=" ">
//         {/* Titles */}
//         {/* <section className="text-center">
//           <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
//             <span >

//               <HighlightComp
//                 title={data?.maintitle || ""}
//                 highlight={data?.highlightWord || ""}
//                 color="#FF7A1F"
//               />
//             </span>

//           </h2>
//           <p className="text-center justify-center text-[24px] font-['Montserrat'] tracking-wide">
//             {data?.subtitle}
//           </p>
//         </section> */}

//         {/* Header */}
//         <header
//           className="relative min-h-[78vh] bg-cover bg-center bg-no-repeat overflow-hidden"
//           style={{
//             backgroundImage: `url(${data?.bgimage})`,
//           }}
//         >
//           <div className="relative z-10 px-6  lg:px-16 flex flex-col lg:flex-row items-start lg:items-center text-center lg:text-left h-full py-24">
//             {/* Left */}
//             <section className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start gap-6">
//               <figure className="flex flex-wrap items-center gap-3 mt-2">
//                 {data?.logo?.map((item, index) => (
//                   <div key={index}>
//                     <Image
//                       loading="lazy"
//                       src={item?.logo || ""}
//                       alt="Preview"
//                       width={150}
//                       height={150}
//                       className="rounded-md object-contain"
//                     />
//                   </div>
//                 ))}
//               </figure>
//               <h2 className="text-center text-amber-500 text-5xl font-bold tracking-wide">
//                 {data?.title}
//               </h2>
//               <section className="text-base font-semibold text-white leading-relaxed text-center lg:text-left space-y-1">
//                 {data?.description}
//               </section>
//               {/* BOTTOM CONTACT US BUTTON */}
//               <div>
//                 <Dialog open={open} onOpenChange={setOpen}>
//                   <DialogTrigger asChild>
//                     <button
//                       onClick={() => setOpen(true)}
//                       className="hidden sm:inline-flex px-4 py-2.5 bg-[#DB5616] rounded-xl hover:brightness-110 cursor-pointer justify-center items-center shadow-[0px_4px_15px_rgba(0,0,0,0.15),inset_0px_4px_4px_rgba(255,255,255,0.35),inset_0px_-4px_4px_rgba(0,0,0,0.3)] text-white text-base font-bold leading-normal transition-all duration-200 ease-in-out active:translate-y-[2px]"
//                     >
//                       {data?.button}
//                     </button>
//                   </DialogTrigger>

//                   <DialogContent
//                     className="
//               backdrop-blur-md bg-black/70 border border-white/20
//               rounded-2xl
//               w-[92%] sm:max-w-lg p-4 sm:p-6 md:p-7
//               mx-auto
//               max-h-[90vh] overflow-y-auto
//             "
//                   >
//                     {/* Form Header */}
//                     <DialogHeader>
//                       <DialogTitle className="text-white font-bold text-lg sm:text-xl md:text-2xl">
//                         Inquiry Form
//                       </DialogTitle>
//                       <p className="text-gray-300 text-xs sm:text-sm mt-1">
//                         Please fill out the form below and we’ll reach you
//                         shortly.
//                       </p>
//                     </DialogHeader>

//                     {/* FORM */}
//                     <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
//                       {/* Name */}
//                       <div>
//                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
//                           Name
//                         </label>
//                         <Input
//                           type="text"
//                           name="name"
//                           placeholder="Enter your name"
//                           value={formData.name}
//                           onChange={handleChange}
//                           required
//                           className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
//                         />
//                       </div>

//                       {/* Email */}
//                       <div>
//                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
//                           Email
//                         </label>
//                         <Input
//                           type="email"
//                           name="email"
//                           placeholder="Enter your email"
//                           value={formData.email}
//                           onChange={handleChange}
//                           required
//                           className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
//                         />
//                       </div>

//                       {/* Mobile (10 digits only) */}
//                       <div>
//                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
//                           Mobile Number
//                         </label>
//                         <Input
//                           type="text"
//                           name="mobile"
//                           placeholder="10 digit mobile number"
//                           value={formData.mobile}
//                           inputMode="numeric"
//                           maxLength={10}
//                           pattern="[0-9]{10}"
//                           onChange={(e) =>
//                             setFormData({
//                               ...formData,
//                               mobile: e.target.value.replace(/\D/g, ""),
//                             })
//                           }
//                           required
//                           className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
//                         />
//                       </div>

//                       {/* Branch */}
//                       <div>
//                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
//                           Branch
//                         </label>
//                         <select
//                           name="branch"
//                           value={formData.branch}
//                           onChange={handleChange}
//                           required
//                           className="w-full rounded-md px-3 py-2 bg-white/10 text-white focus:ring-2 focus:ring-[#FFD580] text-sm sm:text-base"
//                         >
//                           <option value="" className="text-black">
//                             Select Branch
//                           </option>
//                           <option value="Indrapuri" className="text-black">
//                             Indrapuri
//                           </option>
//                           <option value="MP Nagar" className="text-black">
//                             MP Nagar
//                           </option>
//                         </select>
//                       </div>

//                       {/* Honeypot (bot trap) */}
//                       <input
//                         type="text"
//                         name="website"
//                         tabIndex={-1}
//                         autoComplete="off"
//                         className="hidden"
//                         value={formData.website || ""}
//                         onChange={handleChange}
//                       />

//                       {/* Message */}
//                       <div>
//                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
//                           Message
//                         </label>
//                         <textarea
//                           name="message"
//                           rows={4}
//                           placeholder="Write your message here..."
//                           value={formData.message}
//                           onChange={handleChange}
//                           className="w-full rounded-lg p-3 bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] text-sm"
//                         />
//                       </div>

//                       {/* Submit */}
//                       <Button
//                         type="submit"
//                         disabled={submitting}
//                         className="w-full bg-[#C34100] hover:bg-[#ff7a1f] rounded-xl text-white font-bold text-sm sm:text-base py-3 sm:py-4"
//                       >
//                         {submitting ? "Submitting..." : "Submit Inquiry"}
//                       </Button>
//                     </form>
//                   </DialogContent>
//                 </Dialog>
//               </div>
//             </section>

//             {/* Right */}
//             <aside className="w-full lg:w-1/2 flex justify-center items-start mt-10 lg:mt-0">
//               <div className="relative w-full max-w-[600px] rounded-lg shadow-lg flex justify-center items-center">
//                 {/* Certificate Image */}
//                 {data?.certificate && (
//                   <div className="relative w-full h-[350px] md:h-[400px]">
//                     <Image
//                       loading="lazy"
//                       src={data.certificate}
//                       alt="Certificate Preview"
//                       fill
//                       className="object-contain rounded-lg"
//                     />
//                   </div>
//                 )}

//                 {/* Seal (Top Left Corner - Fixed) */}
//                 {/* {data?.seal && (
//                   <Image
//                     loading="lazy"
//                     src={data.seal}
//                     alt="Seal Badge"
//                     width={120}
//                     height={120}
//                     className="absolute top-14 left-20 -translate-x-1/2 -translate-y-1/2 rounded-full  z-10"
//                   />
//                 )} */}
//               </div>
//             </aside>
//           </div>
//         </header>

//         {/* Cards */}
//         {/* =========================================================
//     RECOGNITION / HIGHLIGHT CARDS
// ========================================================= */}
//         <section className="relative z-20 px-4 sm:px-6 lg:px-10 -mt-8 md:-mt-12 lg:-mt-16">
//           <div className="max-w-7xl mx-auto">
//             <div
//               className="
//         grid
//         grid-cols-2
//         lg:grid-cols-4
//         gap-3
//         sm:gap-5
//         lg:gap-6
//       "
//             >
//               {data?.cards?.map((item, idx) => (
//                 <motion.article
//                   key={idx}
//                   initial={{ opacity: 0, y: 25 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.2 }}
//                   transition={{
//                     duration: 0.45,
//                     delay: idx * 0.08,
//                     ease: "easeOut",
//                   }}
//                   whileHover={{
//                     y: -6,
//                     transition: { duration: 0.2 },
//                   }}
//                   className="
//             group
//             relative
//             bg-white
//             rounded-2xl
//             border
//             border-gray-200
//             shadow-[0_10px_35px_rgba(0,0,0,0.08)]
//             hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]
//             transition-shadow
//             duration-300
//             overflow-hidden
//             min-h-[145px]
//             sm:min-h-[165px]
//             md:min-h-[180px]
//             flex
//             items-center
//             justify-center
//           "
//                 >
//                   {/* Orange top accent */}
//                   <div
//                     className="
//               absolute
//               top-0
//               left-0
//               right-0
//               h-1
//               bg-[#DB5616]
//               scale-x-0
//               group-hover:scale-x-100
//               origin-left
//               transition-transform
//               duration-300
//             "
//                   />

//                   <div className="flex flex-col items-center text-center px-3 sm:px-5 py-5">
//                     {/* Icon */}
//                     <div
//                       className="
//                 w-11
//                 h-11
//                 sm:w-14
//                 sm:h-14
//                 rounded-full
//                 bg-[#FFF3EA]
//                 border
//                 border-[#F8D5C0]
//                 flex
//                 items-center
//                 justify-center
//                 mb-3
//                 sm:mb-4
//                 group-hover:scale-105
//                 transition-transform
//                 duration-300
//               "
//                     >
//                       {item?.icon ? (
//                         <Image
//                           loading="lazy"
//                           src={item.icon}
//                           alt={item.title || "Recognition"}
//                           width={32}
//                           height={32}
//                           className="
//                     w-6
//                     h-6
//                     sm:w-8
//                     sm:h-8
//                     object-contain
//                   "
//                         />
//                       ) : (
//                         <span className="text-[#DB5616] text-xl">✦</span>
//                       )}
//                     </div>

//                     {/* Number / Title */}
//                     <h2
//                       className="
//                 text-xl
//                 sm:text-2xl
//                 md:text-3xl
//                 font-extrabold
//                 text-gray-900
//                 tracking-tight
//               "
//                     >
//                       {item.title}
//                     </h2>

//                     {/* Description */}
//                     <p
//                       className="
//                 mt-1.5
//                 text-[11px]
//                 sm:text-xs
//                 md:text-sm
//                 font-medium
//                 text-gray-500
//                 leading-relaxed
//                 max-w-[180px]
//               "
//                     >
//                       {item.description}
//                     </p>
//                   </div>
//                 </motion.article>
//               ))}
//             </div>
//           </div>
//         </section>
//       </div>

//       {/* Partner Logos */}
//       <section className=" z-10 mt-12 px-4 my-3">
//         <h2 className="text-center text-3xl font-bold my-6">
//           {data?.otherrecognizetitle || "Other Recognition"}
//         </h2>

//         <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
//           {data?.companylogos?.map((logo, i) => (
//             <figure key={i} className="flex justify-center items-center">
//               <Image
//                 src={logo?.logo || `/images/${logo}`}
//                 alt={`Partner logo ${i + 1}`}
//                 width={176}
//                 height={80}
//                 className="w-28 sm:w-32 md:w-40 lg:w-44 h-auto"
//               />
//             </figure>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";
import HighlightComp from "@/components/HighlightComp";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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

export default function RecognizedByClient({
  data,
}: {
  data: RecognizeFormData | null;
}) {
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
          className="relative min-h-[76vh] bg-cover bg-center bg-no-repeat overflow-hidden rounded-b-[2.5rem]"
          style={{
            backgroundImage: `url(${data?.bgimage})`,
          }}
        >
          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center text-center lg:text-left h-full py-16 sm:py-20 lg:py-24 gap-10 lg:gap-8">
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
              <h3 className="text-center lg:text-left text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.02] text-amber-500 font-extrabold tracking-tight max-w-3xl drop-shadow-sm">
                {data?.title}
              </h3>
              <section className="text-sm sm:text-base lg:text-lg font-medium text-white/90 leading-7 text-center lg:text-left max-w-2xl">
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
                        Please fill out the form below and we’ll reach you
                        shortly.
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
                  </DialogContent>
                </Dialog>
              </div>
            </section>

            {/* Right */}
            <aside className="w-full lg:w-1/2 flex justify-center items-start mt-10 lg:mt-0">
              <div className="relative w-full max-w-[620px] rounded-3xl bg-white/5 border border-white/10 p-2 sm:p-3 shadow-[0_25px_70px_rgba(0,0,0,0.25)] flex justify-center items-center backdrop-blur-sm">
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

        {/* Premium Recognition Cards */}
        <section className="relative z-20 px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 lg:-mt-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {data?.cards?.map((item, idx) => {
                const cardThemes = [
                  {
                    background:
                      "linear-gradient(135deg, #ffad22 0%, #ed4b24 100%)",
                    glow: "rgba(255,173,34,0.35)",
                    accent: "#ffd15c",
                  },
                  {
                    background:
                      "linear-gradient(135deg, #4669d8 0%, #17358f 100%)",
                    glow: "rgba(70,105,216,0.35)",
                    accent: "#6ec8ff",
                  },
                  {
                    background:
                      "linear-gradient(135deg, #9a52e8 0%, #4b27c7 100%)",
                    glow: "rgba(154,82,232,0.35)",
                    accent: "#d69cff",
                  },
                  {
                    background:
                      "linear-gradient(135deg, #3aa99d 0%, #087d84 100%)",
                    glow: "rgba(58,169,157,0.35)",
                    accent: "#6df0ce",
                  },
                ];
                const theme = cardThemes[idx % cardThemes.length];

                return (
                  <motion.article
                    key={idx}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                      transition: { duration: 0.22 },
                    }}
                    className="group relative min-h-[165px] sm:min-h-[185px] lg:min-h-[205px] rounded-[1.5rem] sm:rounded-[1.75rem] overflow-hidden border border-white/30 shadow-[0_18px_45px_rgba(8,20,55,0.20)] hover:shadow-[0_24px_55px_rgba(8,20,55,0.28)] transition-shadow duration-300"
                    style={{
                      background: theme.background,
                      boxShadow: `0 18px 45px ${theme.glow}`,
                    }}
                  >
                    <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="absolute -left-10 -bottom-14 w-28 h-28 rounded-full bg-black/10 blur-2xl pointer-events-none" />

                    <div className="relative h-full flex flex-col items-center justify-center text-center px-3 sm:px-5 py-6 sm:py-7">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.14)] mb-4 group-hover:scale-110 transition-transform duration-300">
                        {item?.icon ? (
                          <Image
                            loading="lazy"
                            src={item.icon}
                            alt={item.title || "Recognition"}
                            width={32}
                            height={32}
                            className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                          />
                        ) : (
                          <span className="text-gray-900 text-xl font-bold">
                            ✦
                          </span>
                        )}
                      </div>

                      <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-white tracking-tight drop-shadow-sm">
                        {item.title}
                      </h2>

                      <p className="mt-1.5 text-[11px] sm:text-xs lg:text-sm font-medium text-white/90 leading-relaxed max-w-[190px]">
                        {item.description}
                      </p>

                      <div
                        className="mt-4 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                        style={{ backgroundColor: theme.accent }}
                      />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Partner Logos */}
      <section className="z-10 mt-14 sm:mt-16 px-4 my-4">
        <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1d41] my-7">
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
