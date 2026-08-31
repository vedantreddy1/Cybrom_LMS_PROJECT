// // "use client";

// // import React, { useEffect, useState } from "react";
// // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { fetchPrograms } from "@/app/admin/programs/components/actions";
// // import { AnimatedList } from "../ui/animated-list";
// // import Image from "next/image";
// // import { FlipWords } from "../ui/flip-words-copy";
// // import { ContainerTextFlip } from "../ui/container-text-flip-copy";
// // import RotatingText from "../RotatingText";
// // import { FlipPair } from "../FlipPair";
// // import Player from "lottie-react";
// // import animationData from "@/public/lottie/Calendar white.json";
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogTrigger,
// // } from "@/components/ui/dialog";
// // import { Input } from "@/components/ui/input";
// // import { useRouter } from "next/navigation";
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";
// // type CourseItem = {
// //   _id?: string;
// //   icon?: string;
// //   media?: string;
// //   label?: string;
// //   name?: string;
// // };

// // type Course = {
// //   _id: string;
// //   title: string;
// //   typeId?: string;
// //   type?: string;
// //   bgColor?: string;
// //   textColor?: string;
// //   imageURL?: string;
// //   duration?: { course?: string; internship?: string; total?: string };
// //   overview?: {
// //     title?: string;
// //     sections?: { _id?: string; heading?: string; description?: string }[];
// //   };
// //   projectsAndCases?: { title?: string; items?: CourseItem[] };
// //   toolsAndTechnologies?: { title?: string; items?: CourseItem[] };
// //   benefits?: { title?: string; items?: CourseItem[] };
// // };

// // interface CourseviewProps {
// //   slug: string;
// //   urlslug: string;
// // }
// // import { Marquee } from "../magicui/marquee";
// // import { Skeleton } from "../ui/skeleton";
// // import { BackgroundRippleEffect } from "../ui/background-ripple-effect";
// // import { toast } from "sonner";
// // export function ProjectsMarqueeDouble({
// //   items,
// // }: {
// //   items: { icon?: string; media?: string }[];
// // }) {
// //   return (
// //     <div className="relative w-full overflow-hidden m-0 p-0 h-full">
// //       {/* FIRST MARQUEE */}
// //       <div className="h-1/2 flex items-center overflow-hidden">
// //         <Marquee pauseOnHover className="!m-0 !p-0 leading-none w-full">
// //           {items.map((it, i) => (
// //             <img
// //               key={i}
// //               src={it.icon ?? it.media}
// //               className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-24 lg:h-24 object-contain flex-none"
// //             />
// //           ))}
// //         </Marquee>
// //       </div>

// //       {/* SECOND MARQUEE */}
// //       <div className="h-1/2 flex items-center overflow-hidden">
// //         <Marquee reverse pauseOnHover className="!m-0 !p-0 leading-none w-full">
// //           {items.map((it, i) => (
// //             <img
// //               key={i}
// //               src={it.icon ?? it.media}
// //               className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-24 lg:h-24 object-contain flex-none"
// //             />
// //           ))}
// //         </Marquee>
// //       </div>

// //       {/* Edges */}
// //       <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white"></div>
// //       <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white"></div>
// //     </div>
// //   );
// // }

// // import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";

// // type FormDataType = {
// //   name: string;
// //   email: string;
// //   mobile: string;
// //   branch: string;
// //   message: string;
// //   courseInterest: string;
// // };

// // // ✅ Keys for text inputs
// // type TextInputKeys = "name" | "email" | "mobile";
// // export default function CourseTabs({ slug, urlslug }: CourseviewProps) {
// //   console.log("COMPONENT RENDERED");
// //   const [tabs, setTabs] = useState<
// //     {
// //       id: string;
// //       slugs?: string;
// //       urlslug?: string;
// //       label: string;
// //       typeId?: string;
// //       color: string;
// //       textColor?: string;
// //       contentBg: string;
// //     }[]
// //   >([]);
// //   const [activeTab, setActiveTab] = useState<string | null>(null);
// //   const [openModal, setOpenModal] = useState(false);
// //   const router = useRouter();
// //   const [courses, setCourses] = useState<Course[]>([]);
// //   const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
// //   const [loading, setLoading] = useState(true);

// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [modalTitle, setModalTitle] = useState("");
// //   const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
// //   const [modalContent, setModalContent] = useState<React.ReactNode>(null);

// //   const palette = [
// //     { bg: "bg-blue-600", text: "text-white", contentBg: "bg-blue-500" },
// //     { bg: "bg-green-600", text: "text-white", contentBg: "bg-green-500" },
// //     { bg: "bg-purple-600", text: "text-white", contentBg: "bg-purple-500" },
// //     { bg: "bg-amber-600", text: "text-white", contentBg: "bg-amber-500" },
// //     { bg: "bg-rose-600", text: "text-white", contentBg: "bg-rose-500" },
// //   ];

// //   useEffect(() => {
// //     const fetchAll = async () => {
// //       try {
// //         const coursesRes = await fetch("/api/courseschema");
// //         const coursesData: Course[] = await coursesRes.json();
// //         console.log("ALL COURSES");
// //         coursesData.forEach((c) => {
// //           //logger
// //           console.log({
// //             title: c.title,
// //             type: c.type,
// //             typeId: c.typeId,
// //           });
// //         });

// //         console.log("FIRST COURSE", coursesData[0]);

// //         setCourses(coursesData);
// //         console.log("COURSES DATA", coursesData);

// //         const programs = await fetchPrograms();
// //         let foundTypes: any[] = [];

// //         if (Array.isArray(programs)) {
// //           programs.forEach((program: any) => {
// //             (program.subprograms || []).forEach((sub: any) => {
// //               if (sub.slug === slug) {
// //                 console.log("PAGE SLUG", slug);
// //                 console.log("FOUND TYPES", foundTypes);
// //                 foundTypes = sub.types || [];
// //               }
// //             });
// //           });
// //         }

// //         const mapped = (foundTypes || []).map((type: any, idx: number) => {
// //           const paletteItem = palette[idx % palette.length];
// //           return {
// //             id: String(type.slug), //changed from slug to urlslug
// //             urlslug: String(type.urlslug || ""),
// //             label: String(type.title),
// //             typeId: type._id,
// //             color: paletteItem.bg,
// //             textColor: paletteItem.text,
// //             contentBg: paletteItem.contentBg,
// //           };
// //         });

// //         setTabs(mapped);

// //         if (mapped.length > 0) {
// //           setActiveTab(mapped[0].id);
// //           // const match = coursesData.find(
// //           //   (c) =>
// //           //     (c.type && c.type.toString().toLowerCase() === mapped[0].id.toLowerCase()) ||
// //           //     (mapped[0].typeId && c.typeId && c.typeId.toString() === mapped[0].typeId.toString())
// //           // );
// //           console.log("FIRST TAB", mapped[0]);
// //            const firstTab = mapped[0];

// //   const firstCourse = coursesData.find((c) => {
// //     const courseType = c.type?.toLowerCase().trim();

// //     return (
// //       courseType === firstTab.id?.toLowerCase().trim() ||
// //       courseType === firstTab.urlslug?.toLowerCase().trim() ||
// //       c.typeId?.toString() === firstTab.typeId?.toString()
// //     );
// //   });

// //   console.log("FIRST TAB COURSE", firstCourse);
// //           if (coursesData.length > 0) {
// //             setSelectedCourse(firstCourse||null);
// //           }
// //           const match = coursesData.find((c) => {
// //             console.log("Comparing:", {
// //               courseType: c.type,
// //               courseTypeId: c.typeId,
// //               tabId: mapped[0].id,
// //               tabTypeId: mapped[0].typeId,
// //             });
// //             console.log(match);
// //             const courseType = c.type?.toString().toLowerCase();
// //             return (
// //               // (c.type &&
// //               //   c.type.toString().toLowerCase() ===
// //               //     mapped[0].id.toLowerCase()) ||
// //               courseType === mapped[0].id.toLowerCase() || // slug
// //               courseType === mapped[0].urlslug.toLowerCase() || // urlslug fallback
// //               (mapped[0].typeId &&
// //                 c.typeId &&
// //                 c.typeId.toString() === mapped[0].typeId.toString())
// //             );
// //           });

// //           console.log("INITIAL MATCH", match);
// //           // if (match) setSelectedCourseId(match._id);
// //           if (match) setSelectedCourse(match);
// //           else setSelectedCourseId(null);
// //         } else {
// //           setTabs([]);
// //           setActiveTab(null);
// //           setSelectedCourseId(null);
// //         }
// //       } catch (err) {
// //         console.error("Fetch error:", err);
// //       }
// //     };

// //     fetchAll();
// //   }, [slug]);
// //   useEffect(() => {
// //     const timer = setTimeout(() => setLoading(false), 1500);
// //     return () => clearTimeout(timer);
// //   }, []);

// //   // const selectedCourse =
// //   //   courses.find((c) => c._id === selectedCourseId) || null;
// //   // const activeTabObj = tabs.find((t) => t.id === activeTab) || null;
// //   // console.log("SELECTED COURSE ID", selectedCourseId);
// //   // console.log("SELECTED COURSE", selectedCourse);
// //   // useEffect(() => {
// //   //   if (selectedCourseId && courses.length > 0) {
// //   //     const found = courses.find((c) => c._id === selectedCourseId) || null;
// //   //     console.log("RESOLVING COURSE FROM ID:", selectedCourseId, "→", found);
// //   //     setSelectedCourse(found);
// //   //   } else {
// //   //     setSelectedCourse(null);
// //   //   }
// //   // }, [selectedCourseId, courses]);

// //   const [formData, setFormData] = useState<FormDataType>({
// //     name: "",
// //     email: "",
// //     mobile: "",
// //     branch: "",
// //     message: "",
// //     courseInterest: slug,
// //   });

// //   const [submitting, setSubmitting] = useState(false);

// //   // ✅ Safe handleChange
// //   const handleChange = (
// //     e: React.ChangeEvent<
// //       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
// //     >,
// //   ) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name as keyof FormDataType]: value,
// //     }));
// //   };

// //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();
// //     setSubmitting(true);
// //     try {
// //       const res = await submitRegisterForm(formData);
// //       if (res.success) {
// //         toast.success(res.message || "Form submitted successfully!");
// //         setFormData({
// //           name: "",
// //           email: "",
// //           mobile: "",
// //           branch: "",
// //           message: "",
// //           courseInterest: "",
// //         });
// //         setOpenModal(false);
// //       } else {
// //       }
// //     } catch (err: any) {
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   return (
// //     <div className="relative min-h-screen mx-auto md:px-30  py-14 overflow-hidden bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
// //       {/* <BackgroundRippleEffect
// //         rows={90}
// //         cols={50}
// //         cellSize={56}
// //       /> */}

// //       {/* Section Header */}

// //       {loading ? (
// //         <div className="flex flex-col gap-6 animate-pulse">
// //           {/* Header Skeleton */}
// //           <div className="flex justify-between gap-4">
// //             <div className="flex gap-3 items-center flex-grow">
// //               <Skeleton className="w-16 h-16 rounded-xl" />
// //               <div className="flex flex-col gap-2 w-full">
// //                 <Skeleton className="h-6 w-1/3" />
// //                 <Skeleton className="h-4 w-1/2" />
// //               </div>
// //             </div>
// //             <Skeleton className="w-20 h-20 rounded-full" />
// //           </div>

// //           {/* Two-column skeleton layout */}
// //           <div className="flex flex-col md:flex-row gap-4 md:gap-6 h-full mt-4">
// //             {/* LEFT Skeleton */}
// //             <div className="bg-white rounded-3xl shadow-md p-6 flex flex-col gap-4 flex-1">
// //               <Skeleton className="h-8 w-1/3 mx-auto" />
// //               <Skeleton className="h-10 w-1/2 mx-auto" />
// //               <div className="flex flex-col gap-3 mt-6">
// //                 {Array(4)
// //                   .fill(0)
// //                   .map((_, i) => (
// //                     <Skeleton key={i} className="h-6 w-full rounded-md" />
// //                   ))}
// //               </div>
// //             </div>

// //             {/* RIGHT Skeleton */}
// //             <div className="flex flex-col gap-4 md:basis-[30%]">
// //               <div className="bg-white rounded-3xl shadow-md p-6 flex flex-col gap-3">
// //                 <Skeleton className="h-6 w-1/2" />
// //                 <div className="flex flex-wrap gap-2 mt-3">
// //                   {Array(6)
// //                     .fill(0)
// //                     .map((_, i) => (
// //                       <Skeleton key={i} className="h-8 w-16 rounded-md" />
// //                     ))}
// //                 </div>
// //               </div>
// //               <div className="bg-white rounded-3xl shadow-md p-6 flex flex-col gap-3">
// //                 <Skeleton className="h-6 w-1/3" />
// //                 {Array(4)
// //                   .fill(0)
// //                   .map((_, i) => (
// //                     <Skeleton key={i} className="h-5 w-full rounded-md" />
// //                   ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       ) : (
// //         <div className="">
// //           <div className="text-center space-y-2 mb-10">
// //             <h1 className="text-2xl md:text-3xl font-semibold text-[#DB5616]">
// //               Join Cybrom’s Placement Program
// //             </h1>
// //             <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
// //               Enhance Your Career with Cybrom Technology’s {slug} Course
// //             </p>
// //           </div>

// //           {/* Scrollable Area */}
// //           <div className="flex flex-col lg:flex-row w-full mt-4 gap-4 overflow-hidden lg:h-[calc(110vh-100px)]">
// //             {/* ====== TABS COLUMN ====== */}
// //             <div
// //               className="
// //       w-full lg:w-[260px] xl:w-64 2xl:w-76
// //       flex flex-col
// //       gap-2 lg:gap-3
// //       px-4 lg:px-3 py-2
// //       shrink-0
// //       overflow-visible
// //     "
// //             >
// //               {tabs.map((tab) => (
// //                 <div
// //                   key={tab.id}
// //                   className="
// //           relative rounded-xl
// //           transition-all duration-200
// //           w-full h-22 sm:h-16 lg:h-28 2xl:h-16
// //         "
// //                 >
// //                   <button
// //                     onClick={() => {
// //                       setActiveTab(tab.id);
// //                       // const matched = courses.find(
// //                       //   (c) =>
// //                       //     (c.type &&
// //                       //       c.type.toString().toLowerCase() ===
// //                       //         tab.id.toLowerCase()) ||
// //                       //     (tab.typeId &&
// //                       //       c.typeId &&
// //                       //       c.typeId.toString() === tab.typeId.toString()),
// //                       // );
// //                       console.log("CLICKED TAB", tab);
// //                       console.log("TAB DATA", tab);

// //                       courses.forEach((c) => {
// //                         console.log({
// //                           course: c.title,
// //                           courseType: JSON.stringify(
// //                             c.type?.toLowerCase().trim(),
// //                           ),
// //                           tabSlug: JSON.stringify(tab.id?.toLowerCase().trim()),
// //                           tabUrlSlug: JSON.stringify(
// //                             tab.urlslug?.toLowerCase().trim(),
// //                           ),
// //                           slugMatch:
// //                             c.type?.toLowerCase().trim() ===
// //                             tab.id?.toLowerCase().trim(),
// //                           urlMatch:
// //                             c.type?.toLowerCase().trim() ===
// //                             tab.urlslug?.toLowerCase().trim(),
// //                         });
// //                       });

// //                       // const matched = courses.find((c) => {
// //                       //   console.log("Checking", {
// //                       //     courseTitle: c.title,
// //                       //     courseType: c.type,
// //                       //     courseTypeId: c.typeId,
// //                       //     tabId: tab.id,
// //                       //     tabTypeId: tab.typeId,
// //                       //   });
// //                       //   const courseType = c.type?.toString().toLowerCase();
// //                       //   console.log(
// //                       //     "Available course typeIds",
// //                       //     courses.map((c) => ({
// //                       //       title: c.title,
// //                       //       typeId: c.typeId,
// //                       //     })),
// //                       //   );
// //                       //   return (
// //                       //     // (c.type &&
// //                       //     courseType === tab.slugs?.toLowerCase() ||
// //                       //     courseType === tab.urlslug?.toLowerCase() ||
// //                       //     c.typeId?.toString() === tab.typeId?.toString()(
// //                       //         tab.typeId &&
// //                       //           c.typeId &&
// //                       //           c.typeId.toString() === tab.typeId.toString(),
// //                       //       )
// //                       //   );
// //                       // });
// //                       const matched = courses.find((c) => {
// //                         const courseType = c.type?.toLowerCase().trim();

// //                         const tabSlug = tab.id?.toLowerCase().trim();
// //                         const tabUrlSlug = tab.urlslug?.toLowerCase().trim();
// //                         console.log(
// //                           "CLICKED TAB FULL",
// //                           JSON.stringify(tab, null, 2),
// //                         );

// //                         return (
// //                           courseType === tabSlug || courseType === tabUrlSlug
// //                         );
// //                       });
// //                       // const matched = courses[0];

// //                       console.log("MATCHED COURSE", matched);

// //                       // setSelectedCourseId(matched ? matched._id : null);
// //                       // setSelectedCourseId(matched ? matched._id : null);
// //                       setSelectedCourse(matched || null);
// //                     }}
// //                     style={{
// //                       backgroundColor:
// //                         activeTab === tab.id
// //                           ? selectedCourse?.bgColor
// //                           : "white",
// //                     }}
// //                     className={`
// //             w-full h-full
// //             flex items-center justify-center
// //             rounded-lg font-bold
// //             text-[11px] sm:text-sm md:text-xl
// //             transition-all duration-200 cursor-pointer
// //             ${
// //               activeTab === tab.id
// //                 ? "text-white shadow-md py-4 px-4 border border-gray-300"
// //                 : "bg-white text-gray-700 py-4 px-4 hover:bg-gray-100 "
// //             }
// //           `}
// //                   >
// //                     {tab.label}
// //                   </button>
// //                 </div>
// //               ))}
// //             </div>

// //             {/* ====== MAIN CONTENT AREA ====== */}
// //             <div
// //               className="
// //       flex-1 h-full
// //       lg:rounded-2xl
// //       flex flex-col
// //       p-3 sm:p-4 md:p-6 lg:p-8
// //       border border-gray-700
// //       overflow-hidden
// //       bg-black/10
// //     "
// //               // style={{
// //               //   background: `linear-gradient(to bottom, ${selectedCourse?.bgColor}25, ${selectedCourse?.bgColor}25)`,
// //               // }}
// //             >
// //               {!selectedCourse ? (
// //                 <div className="text-gray-400 text-center my-auto">
// //                   Select a course to view details
// //                 </div>
// //               ) : (
// //                 <>
// //                   {/* ====== HEADER ====== */}
// //                   <div className="flex flex-row items-center gap-3 md:gap-5 w-full">
// //                     {/* Left Card */}
// //                     <div
// //                       style={{
// //                         backgroundColor: selectedCourse?.bgColor,
// //                         borderColor: selectedCourse?.bgColor,
// //                       }}
// //                       className="
// //       relative flex items-center gap-2 text-left
// //       text-xs sm:text-sm md:text-xl lg:text-2xl
// //       font-bold rounded-xl shadow-md p-3 sm:p-4 md:p-5
// //       flex-1 min-w-0      /* ⭐ MAIN FIX */
// //     "
// //                     >
// //                       {/* Animation GIF */}
// //                       <div className="flex-none w-10 sm:w-12 md:w-20 h-10 sm:h-12 md:h-20 relative rounded-xl overflow-hidden shadow-lg">
// //                         <Image
// //                           src="/images/Gif-01.gif"
// //                           alt="Animation"
// //                           fill
// //                           className="object-cover"
// //                         />
// //                       </div>

// //                       {/* Text */}
// //                       <div className="flex items-center gap-2 flex-wrap overflow-hidden break-words">
// //                         <span className="font-semibold text-white text-xs sm:text-sm md:text-sm">
// //                           Duration -
// //                         </span>

// //                         <h2 className="text-xs sm:text-sm md:text-sm lg:text-3xl font-bold text-white break-words">
// //                           {selectedCourse?.duration?.total || "—"} Months
// //                         </h2>

// //                         <span className="text-white text-xs sm:text-sm md:text-sm">
// //                           (
// //                         </span>

// //                         <FlipPair
// //                           pairs={[
// //                             {
// //                               value: selectedCourse?.duration?.course
// //                                 ? selectedCourse.duration.course +
// //                                   " Months Training"
// //                                 : "—",
// //                               label: "Training",
// //                             },
// //                             {
// //                               value: selectedCourse?.duration?.internship
// //                                 ? selectedCourse.duration.internship +
// //                                   " Months Internship"
// //                                 : "—",
// //                               label: "Internship",
// //                             },
// //                           ]}
// //                           valueClassName="text-xs sm:text-sm md:text-sm lg:text-2xl font-bold text-white break-words"
// //                         />

// //                         <span className="text-white text-xs sm:text-sm md:text-sm">
// //                           )
// //                         </span>
// //                       </div>
// //                     </div>

// //                     {/* Right Avatar */}
// //                     <div
// //                       className="
// //       flex shrink-0
// //       w-20 md:w-24 lg:w-28
// //       h-20 md:h-24 lg:h-28
// //       relative rounded-full overflow-hidden border-4 p-2
// //       items-center justify-center
// //     "
// //                     >
// //                       {selectedCourse?.imageURL && (
// //                         <Image
// //                           src={selectedCourse?.imageURL}
// //                           alt="Student"
// //                           fill
// //                           className="object-cover rounded-full"
// //                         />
// //                       )}
// //                     </div>
// //                   </div>

// //                   {/* ====== CONTENT AREA ====== */}
// //                   <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-3 flex-1 overflow-hidden">
// //                     {/* LEFT CARD */}
// //                     <Card
// //                       className="
// //     bg-white rounded-2xl shadow-md px-6 flex flex-col w-full lg:w-[60%]
// //     h-[280px] sm:h-[320px] md:h-[380px] lg:h-auto
// //   "
// //                     >
// //                       <div
// //                         className="
// //       flex-1 overflow-y-auto
// //       scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 pr-2
// //     "
// //                       >
// //                         {/* MAIN TITLE CENTERED */}
// //                         <h2 className="text-2xl font-bold text-blue-700  text-center">
// //                           {selectedCourse.title}
// //                         </h2>

// //                         <ul className="pl-2">
// //                           {(selectedCourse?.overview?.sections || []).map(
// //                             (s, i) => (
// //                               <li
// //                                 key={i}
// //                                 className="
// //             relative text-gray-700 leading-[1.8]
// //           "
// //                               >
// //                                 {/* Heading on its own line */}
// //                                 <h3 className="text-blue-700 font-bold text-[20px]  flex items-start">
// //                                   {/* Orange dot */}
// //                                   <span className="w-2 h-2 mt-4 mr-2 rounded-full bg-orange-500"></span>
// //                                   {s.heading}
// //                                 </h3>

// //                                 {/* Description on NEW line */}
// //                                 <p className="text-[15px] font-base pl-4 text-gray-600 leading-tight">
// //                                   {s.description}
// //                                 </p>
// //                               </li>
// //                             ),
// //                           )}
// //                         </ul>
// //                       </div>
// //                     </Card>

// //                     <div className="flex flex-col gap-3 w-full lg:w-[40%] h-full">
// //                       {/* CARD 1 — TOP (Projects Marquee) */}
// //                       <div className="bg-white rounded-2xl shadow-md flex-[0_0_30%] sm:flex-[0_0_45%] md:flex-[0_0_35%] overflow-hidden">
// //                         <ProjectsMarqueeDouble
// //                           items={
// //                             selectedCourse.toolsAndTechnologies?.items || []
// //                           }
// //                         />
// //                       </div>

// //                       {/* CARD 2 — BOTTOM (Benefits List) */}
// //                       <div className="bg-white rounded-2xl shadow-md p-3 flex-[0_0_60%] overflow-hidden">
// //                         <div
// //                           className="
// //       h-full overflow-y-auto
// //       scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100
// //       pr-2 pb-3
// //     "
// //                         >
// //                           <AnimatedList delay={500}>
// //                             {(selectedCourse?.benefits?.items || []).map(
// //                               (it, i) => (
// //                                 <div
// //                                   key={i}
// //                                   className="
// //             flex items-center
// //             border-b last:border-none
// //             hover:bg-gray-50 transition
// //             m-0 p-0
// //           "
// //                                 >
// //                                   {/* Icon */}
// //                                   {it.icon ? (
// //                                     <div className="w-7 h-7 mr-2 m-1 overflow-hidden flex items-center justify-center">
// //                                       <img
// //                                         src={it.icon}
// //                                         alt=""
// //                                         className="max-w-full max-h-full object-contain"
// //                                       />
// //                                     </div>
// //                                   ) : (
// //                                     <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-semibold text-md mr-3">
// //                                       {it.label?.charAt(0)}
// //                                     </div>
// //                                   )}

// //                                   {/* Text */}
// //                                   <span className="text-md font-medium text-gray-800 leading-tight">
// //                                     {it.label}
// //                                   </span>
// //                                 </div>
// //                               ),
// //                             )}
// //                           </AnimatedList>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="flex justify-center gap-4 mt-6 w-full">
// //                     <button
// //                       onClick={() =>
// //                         router.push(`/${slug}/${selectedCourse.type}`)
// //                       }
// //                       className="
// //         bg-orange-500 hover:bg-orange-600 text-white cursor-pointer
// //         px-6 py-3 rounded-xl font-semibold
// //         transition-all duration-200
// //       "
// //                     >
// //                       Explore This Course
// //                     </button>

// //                     <button
// //                       onClick={() => setOpenModal(true)}
// //                       className="
// //     bg-orange-500 hover:bg-orange-600 text-white
// //     px-6 py-3 rounded-xl font-semibold cursor-pointer
// //     transition-all duration-200
// //   "
// //                     >
// //                       Request a Call Back
// //                     </button>
// //                   </div>
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //       <div className="absolute bottom-6 sm:bottom-10 w-full flex justify-center z-10">
// //         {openModal && (
// //           <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
// //             <Dialog open={openModal} onOpenChange={setOpenModal}>
// //               {/* Overlay / Backdrop */}
// //               <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />

// //               <DialogContent
// //                 className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
// //                             bg-white/5 border border-white/20 rounded-2xl w-[92%] sm:max-w-lg
// //                             p-4 sm:p-6 md:p-7 max-h-[90vh] overflow-y-auto"
// //               >
// //                 <DialogHeader>
// //                   <DialogTitle className="text-white font-bold text-lg sm:text-xl md:text-2xl">
// //                     Inquiry Form
// //                   </DialogTitle>
// //                   <p className="text-gray-300 text-xs sm:text-sm mt-1">
// //                     Please fill out the form below and we’ll reach you shortly.
// //                   </p>
// //                 </DialogHeader>

// //                 <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
// //                   {(["name", "email", "mobile"] as TextInputKeys[]).map(
// //                     (field) => (
// //                       <div key={field}>
// //                         <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
// //                           {field.charAt(0).toUpperCase() + field.slice(1)}
// //                         </label>
// //                         <Input
// //                           type={field === "email" ? "email" : "text"}
// //                           name={field}
// //                           placeholder={`Enter your ${field}`}
// //                           value={formData[field]}
// //                           onChange={handleChange}
// //                           required
// //                           className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
// //                         />
// //                       </div>
// //                     ),
// //                   )}

// //                   {/* Branch */}
// //                   <div>
// //                     <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
// //                       Branch
// //                     </label>

// //                     <Select
// //                       value={formData.branch}
// //                       onValueChange={(value) =>
// //                         setFormData((prev) => ({ ...prev, branch: value }))
// //                       }
// //                     >
// //                       <SelectTrigger className="w-full bg-black/20 text-white rounded-md focus:ring-2 focus:ring-[#FFD580]">
// //                         <SelectValue placeholder="Select Branch" />
// //                       </SelectTrigger>

// //                       <SelectContent className="bg-black/70 backdrop-blur-md text-white">
// //                         <SelectItem value="Indrapuri">Indrapuri</SelectItem>
// //                         <SelectItem value="MP Nagar">MP Nagar</SelectItem>
// //                       </SelectContent>
// //                     </Select>
// //                   </div>

// //                   {/* Message */}
// //                   <div>
// //                     <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
// //                       Message
// //                     </label>
// //                     <textarea
// //                       name="message"
// //                       rows={4}
// //                       placeholder="Write your message here..."
// //                       value={formData.message}
// //                       onChange={handleChange}
// //                       required
// //                       className="w-full rounded-lg p-3 bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] text-sm"
// //                     />
// //                   </div>

// //                   <Button
// //                     type="submit"
// //                     className="w-full bg-[#C34100] hover:bg-[#ff7a1f] rounded-xl text-white font-bold text-sm sm:text-base py-3 sm:py-4"
// //                     disabled={submitting}
// //                   >
// //                     {submitting ? "Submitting..." : "Submit Inquiry"}
// //                   </Button>
// //                 </form>
// //               </DialogContent>
// //             </Dialog>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }
"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import { AnimatedList } from "../ui/animated-list";
import Image from "next/image";
import { FlipWords } from "../ui/flip-words-copy";
import { ContainerTextFlip } from "../ui/container-text-flip-copy";
import RotatingText from "../RotatingText";
import { FlipPair } from "../FlipPair";
import Player from "lottie-react";
import animationData from "@/public/lottie/Calendar white.json";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
type CourseItem = {
  _id?: string;
  icon?: string;
  media?: string;
  label?: string;
  name?: string;
};

type Course = {
  _id: string;
  title: string;
  typeId?: string;
  type?: string;
  bgColor?: string;
  textColor?: string;
  imageURL?: string;
  duration?: { course?: string; internship?: string; total?: string };
  overview?: {
    title?: string;
    sections?: { _id?: string; heading?: string; description?: string }[];
  };
  projectsAndCases?: { title?: string; items?: CourseItem[] };
  toolsAndTechnologies?: { title?: string; items?: CourseItem[] };
  benefits?: { title?: string; items?: CourseItem[] };
};

interface CourseviewProps {
  slug: string;
  urlslug: string;
}
import { Marquee } from "../magicui/marquee";
import { Skeleton } from "../ui/skeleton";
import { BackgroundRippleEffect } from "../ui/background-ripple-effect";
import { toast } from "sonner";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  GraduationCap,
  Laptop2,
  Layers3,
  Rocket,
  Smartphone,
  Users,
} from "lucide-react";
export function ProjectsMarqueeDouble({
  items,
}: {
  items: { icon?: string; media?: string }[];
}) {
  return (
    <div className="relative w-full overflow-hidden m-0 p-0 h-full">
      {/* FIRST MARQUEE */}
      <div className="h-1/2 flex items-center overflow-hidden">
        <Marquee pauseOnHover className="!m-0 !p-0 leading-none w-full">
          {items.map((it, i) => (
            <img
              key={i}
              src={it.icon ?? it.media}
              className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-24 lg:h-24 object-contain flex-none"
            />
          ))}
        </Marquee>
      </div>

      {/* SECOND MARQUEE */}
      <div className="h-1/2 flex items-center overflow-hidden">
        <Marquee reverse pauseOnHover className="!m-0 !p-0 leading-none w-full">
          {items.map((it, i) => (
            <img
              key={i}
              src={it.icon ?? it.media}
              className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-24 lg:h-24 object-contain flex-none"
            />
          ))}
        </Marquee>
      </div>

      {/* Edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white"></div>
    </div>
  );
}

import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";

type FormDataType = {
  name: string;
  email: string;
  mobile: string;
  branch: string;
  message: string;
  courseInterest: string;
};

// ✅ Keys for text inputs
type TextInputKeys = "name" | "email" | "mobile";
export default function CourseTabs({ slug, urlslug }: CourseviewProps) {
  console.log("COMPONENT RENDERED");
  const [tabs, setTabs] = useState<
    {
      id: string;
      slugs?: string;
      urlslug?: string;
      label: string;
      typeId?: string;
      color: string;
      textColor?: string;
      contentBg: string;
    }[]
  >([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);

  const palette = [
    { bg: "bg-blue-600", text: "text-white", contentBg: "bg-blue-500" },
    { bg: "bg-green-600", text: "text-white", contentBg: "bg-green-500" },
    { bg: "bg-purple-600", text: "text-white", contentBg: "bg-purple-500" },
    { bg: "bg-amber-600", text: "text-white", contentBg: "bg-amber-500" },
    { bg: "bg-rose-600", text: "text-white", contentBg: "bg-rose-500" },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const coursesRes = await fetch("/api/courseschema");
        const coursesData: Course[] = await coursesRes.json();
        console.log("ALL COURSES");
        coursesData.forEach((c) => {
          //logger
          console.log({
            title: c.title,
            type: c.type,
            typeId: c.typeId,
          });
        });

        console.log("FIRST COURSE", coursesData[0]);

        setCourses(coursesData);
        console.log("COURSES DATA", coursesData);

        const programs = await fetchPrograms();
        let foundTypes: any[] = [];

        if (Array.isArray(programs)) {
          programs.forEach((program: any) => {
            (program.subprograms || []).forEach((sub: any) => {
              if (sub.slug === slug) {
                console.log("PAGE SLUG", slug);
                console.log("FOUND TYPES", foundTypes);
                foundTypes = sub.types || [];
              }
            });
          });
        }

        const mapped = (foundTypes || []).map((type: any, idx: number) => {
          const paletteItem = palette[idx % palette.length];
          return {
            id: String(type.slug), //changed from slug to urlslug
            urlslug: String(type.urlslug || ""),
            label: String(type.title),
            typeId: type._id,
            color: paletteItem.bg,
            textColor: paletteItem.text,
            contentBg: paletteItem.contentBg,
          };
        });

        setTabs(mapped);

        if (mapped.length > 0) {
          setActiveTab(mapped[0].id);
          // const match = coursesData.find(
          //   (c) =>
          //     (c.type && c.type.toString().toLowerCase() === mapped[0].id.toLowerCase()) ||
          //     (mapped[0].typeId && c.typeId && c.typeId.toString() === mapped[0].typeId.toString())
          // );
          console.log("FIRST TAB", mapped[0]);
          const firstTab = mapped[0];

          const firstCourse = coursesData.find((c) => {
            const courseType = c.type?.toLowerCase().trim();

            return (
              courseType === firstTab.id?.toLowerCase().trim() ||
              courseType === firstTab.urlslug?.toLowerCase().trim() ||
              c.typeId?.toString() === firstTab.typeId?.toString()
            );
          });

          console.log("FIRST TAB COURSE", firstCourse);
          if (coursesData.length > 0) {
            setSelectedCourse(firstCourse || null);
          }
          const match = coursesData.find((c) => {
            console.log("Comparing:", {
              courseType: c.type,
              courseTypeId: c.typeId,
              tabId: mapped[0].id,
              tabTypeId: mapped[0].typeId,
            });
            // console.log(match);
            const courseType = c.type?.toString().toLowerCase();
            return (
              // (c.type &&
              //   c.type.toString().toLowerCase() ===
              //     mapped[0].id.toLowerCase()) ||
              courseType === mapped[0].id.toLowerCase() || // slug
              courseType === mapped[0].urlslug.toLowerCase() || // urlslug fallback
              (mapped[0].typeId &&
                c.typeId &&
                c.typeId.toString() === mapped[0].typeId.toString())
            );
          });

          console.log("INITIAL MATCH", match);
          // if (match) setSelectedCourseId(match._id);
          if (match) setSelectedCourse(match);
          else setSelectedCourseId(null);
        } else {
          setTabs([]);
          setActiveTab(null);
          setSelectedCourseId(null);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchAll();
  }, [slug]);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // const selectedCourse =
  //   courses.find((c) => c._id === selectedCourseId) || null;
  // const activeTabObj = tabs.find((t) => t.id === activeTab) || null;
  // console.log("SELECTED COURSE ID", selectedCourseId);
  // console.log("SELECTED COURSE", selectedCourse);
  // useEffect(() => {
  //   if (selectedCourseId && courses.length > 0) {
  //     const found = courses.find((c) => c._id === selectedCourseId) || null;
  //     console.log("RESOLVING COURSE FROM ID:", selectedCourseId, "→", found);
  //     setSelectedCourse(found);
  //   } else {
  //     setSelectedCourse(null);
  //   }
  // }, [selectedCourseId, courses]);

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    mobile: "",
    branch: "",
    message: "",
    courseInterest: slug,
  });

  const [submitting, setSubmitting] = useState(false);

  // ✅ Safe handleChange
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name as keyof FormDataType]: value,
    }));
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
          courseInterest: "",
        });
        setOpenModal(false);
      } else {
      }
    } catch (err: any) {
    } finally {
      setSubmitting(false);
    }
  };

  const sidebarIcons = [
    Code2,
    Smartphone,
    BrainCircuit,
    BarChart3,
    Database,
    Layers3,
  ];
  const technologyItems = selectedCourse?.toolsAndTechnologies?.items || [];
  const benefitItems = selectedCourse?.benefits?.items || [];
  const projectCount = selectedCourse?.projectsAndCases?.items?.length || 0;
  const durationTotal = selectedCourse?.duration?.total || "—";
  const courseTitle = selectedCourse?.title || "";
  const overviewTitle = selectedCourse?.overview?.title || "Certification in";
  const overviewPrefix =
    overviewTitle
      .replace(courseTitle, "")
      .trim()
      .replace(/[-–—:]+$/, "") || "Certification in";
  const titleWords = courseTitle.split(" ");
  const titleLead = titleWords.slice(0, -1).join(" ") || courseTitle;
  const titleAccent = titleWords.length > 1 ? titleWords.at(-1) : "";

  const selectCourse = (tab: (typeof tabs)[number]) => {
    setActiveTab(tab.id);
    const matched = courses.find((c) => {
      const courseType = c.type?.toLowerCase().trim();
      return (
        courseType === tab.id?.toLowerCase().trim() ||
        courseType === tab.urlslug?.toLowerCase().trim() ||
        c.typeId?.toString() === tab.typeId?.toString()
      );
    });
    setSelectedCourse(matched || null);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050b29] px-3 py-6 text-white sm:px-5 lg:px-7 xl:px-10">
      {loading ? (
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 animate-pulse">
          <div className="h-28 rounded-3xl bg-white/10" />
          <div className="grid gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
            <div className="h-[520px] rounded-3xl bg-white/10" />
            <div className="h-[700px] rounded-3xl bg-white/10" />
          </div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1500px] gap-5 lg:grid-cols-[290px_minmax(0,1fr)] xl:gap-7">
          <aside className="min-w-0 lg:pt-3">
            <div className="mb-4 flex items-center gap-3 px-1">
              <span className="h-5 w-1 rounded-full bg-[#ff7418]" />
              <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                Explore Our Courses
              </h2>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {tabs.map((tab, index) => {
                const Icon = sidebarIcons[index % sidebarIcons.length];
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectCourse(tab)}
                    className={`group relative flex min-w-[235px] items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 lg:min-w-0 ${
                      active
                        ? "border-[#ff7a18] bg-gradient-to-r from-[#49271e] to-[#181a3d] shadow-[0_0_24px_rgba(255,116,24,0.28)]"
                        : "border-white/15 bg-[#091338] hover:border-white/30 hover:bg-[#0d1946]"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${active ? "bg-[#ff7418] text-white" : "bg-[#10204f] text-white/80"}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-5 sm:text-base">
                        {tab.label}
                      </span>
                      {active && (
                        <span className="mt-1 block text-xs font-medium text-[#ff9a54]">
                          Popular Choice
                        </span>
                      )}
                    </span>
                    <ChevronRight
                      className={`h-5 w-5 shrink-0 ${active ? "text-[#ff8b38]" : "text-white/60"}`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="min-w-0">
            {!selectedCourse ? (
              <div className="flex min-h-[520px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-white/50">
                Select a course to view details
              </div>
            ) : (
              <div className="space-y-5">
                <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#10277a] via-[#17236c] to-[#25145e] shadow-[0_18px_60px_rgba(0,0,0,0.28)]">
                  <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5" />
                  <div className="relative p-5 sm:p-7">
                    <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl sm:h-24 sm:w-24">
                        <CalendarDays className="h-12 w-12 text-[#f47a24] sm:h-14 sm:w-14" />
                      </div>
                      <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2 text-sm font-medium text-[#ff9a54]">
                          Duration <span className="h-px w-7 bg-[#ff8a3d]" />
                        </div>
                        <div className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                          {durationTotal} Months
                        </div>
                        <p className="mt-1 text-sm text-white/65 sm:text-base">
                          Comprehensive Learning Journey
                        </p>
                      </div>
                    </div>

                    {selectedCourse.imageURL ? (
                      <div className="pointer-events-none absolute bottom-4 right-8 hidden h-36 w-36 items-center justify-center xl:flex">
                        <img
                          src={selectedCourse.imageURL}
                          alt=""
                          className="h-32 w-32 object-contain drop-shadow-[0_12px_25px_rgba(0,0,0,0.3)]"
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-2 border-t border-white/15 sm:grid-cols-4">
                    {[
                      {
                        icon: Rocket,
                        value: `${projectCount}+`,
                        label: "Projects",
                      },
                      {
                        icon: GraduationCap,
                        value: `${selectedCourse.overview?.sections?.length || 0}+`,
                        label: "Topics",
                      },
                      { icon: Code2, value: "Hands-on", label: "Training" },
                      {
                        icon: BriefcaseBusiness,
                        value: "Placement",
                        label: "Assistance",
                      },
                    ].map(({ icon: StatIcon, value, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 border-white/15 px-4 py-4 sm:justify-center sm:border-r last:border-r-0"
                      >
                        <StatIcon className="h-5 w-5 shrink-0 text-[#ff8a3d]" />
                        <div>
                          <div className="text-sm font-semibold sm:text-base">
                            {value}
                          </div>
                          <div className="text-[11px] text-white/55 sm:text-xs">
                            {label}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
                  <section className="rounded-3xl bg-white p-6 text-[#111a38] shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-8">
                    <div className="mb-4 border-b border-gray-200 pb-4">
                      <div className="text-xl font-bold sm:text-2xl">
                        {overviewPrefix}
                      </div>
                      <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {titleLead}{" "}
                        <span className="text-[#f26f21]">{titleAccent}</span>
                      </h1>
                      <div className="mt-3 h-1 w-10 rounded-full bg-[#f26f21]" />
                    </div>

                    <div className="divide-y divide-gray-200">
                      {(selectedCourse.overview?.sections || []).map(
                        (section, index) => (
                          <div
                            key={section._id || index}
                            className="flex gap-4 py-4 first:pt-2"
                          >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-[#f26f21]">
                              {index === 0 ? (
                                <Code2 className="h-6 w-6" />
                              ) : index === 1 ? (
                                <Database className="h-6 w-6" />
                              ) : index === 2 ? (
                                <Layers3 className="h-6 w-6" />
                              ) : (
                                <Laptop2 className="h-6 w-6" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-base font-bold sm:text-lg">
                                {section.heading}
                              </h3>
                              <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-[15px]">
                                {section.description}
                              </p>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </section>

                  <div className="space-y-5">
                    <section className="rounded-3xl border border-white/10 bg-[#0b163d] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-6">
                      <h2 className="text-xl font-bold sm:text-2xl">
                        Technologies You’ll Master
                      </h2>
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {technologyItems.map((item, index) => (
                          <div
                            key={item._id || index}
                            className="flex min-h-[82px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0e1c49] px-2 py-3 text-center transition hover:border-[#ff7418]/60"
                          >
                            {item.media || item.icon ? (
                              <img
                                src={item.media || item.icon}
                                alt={item.name || "Technology"}
                                className="h-9 w-14 object-contain"
                              />
                            ) : (
                              <Code2 className="h-8 w-8 text-[#ff8a3d]" />
                            )}
                            <span className="mt-2 line-clamp-1 text-xs font-medium text-white/90">
                              {item.name || item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="rounded-3xl border border-white/10 bg-[#0b163d] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-6">
                      <h2 className="text-xl font-bold sm:text-2xl">
                        Why Learn With Cybrom?
                      </h2>
                      <div className="mt-4 space-y-3">
                        {benefitItems.map((item, index) => (
                          <div
                            key={item._id || index}
                            className="flex items-center gap-3"
                          >
                            {item.icon ? (
                              <img
                                src={item.icon}
                                alt=""
                                className="h-7 w-7 shrink-0 object-contain"
                              />
                            ) : (
                              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#ff8a3d]" />
                            )}
                            <span className="text-sm leading-5 text-white/90 sm:text-[15px]">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/${slug}/${selectedCourse.type}`)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#ff7418] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(255,116,24,0.25)] transition hover:bg-[#ff842e] sm:text-base"
                  >
                    Explore This Course <ArrowRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenModal(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#ff7418] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#ff7418]/10 sm:text-base"
                  >
                    Request a Call Back <Users className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      )}
      <div className="absolute bottom-6 sm:bottom-10 w-full flex justify-center z-10">
        {openModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <Dialog open={openModal} onOpenChange={setOpenModal}>
              {/* Overlay / Backdrop */}
              <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />

              <DialogContent
                className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            bg-white/5 border border-white/20 rounded-2xl w-[92%] sm:max-w-lg
                            p-4 sm:p-6 md:p-7 max-h-[90vh] overflow-y-auto"
              >
                <DialogHeader>
                  <DialogTitle className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                    Inquiry Form
                  </DialogTitle>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1">
                    Please fill out the form below and we’ll reach you shortly.
                  </p>
                </DialogHeader>

                <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
                  {(["name", "email", "mobile"] as TextInputKeys[]).map(
                    (field) => (
                      <div key={field}>
                        <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
                          {field.charAt(0).toUpperCase() + field.slice(1)}
                        </label>
                        <Input
                          type={field === "email" ? "email" : "text"}
                          name={field}
                          placeholder={`Enter your ${field}`}
                          value={formData[field]}
                          onChange={handleChange}
                          required
                          className="bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] h-10 sm:h-11"
                        />
                      </div>
                    ),
                  )}

                  {/* Branch */}
                  <div>
                    <label className="text-gray-200 text-xs sm:text-sm mb-1 block">
                      Branch
                    </label>

                    <Select
                      value={formData.branch}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, branch: value }))
                      }
                    >
                      <SelectTrigger className="w-full bg-black/20 text-white rounded-md focus:ring-2 focus:ring-[#FFD580]">
                        <SelectValue placeholder="Select Branch" />
                      </SelectTrigger>

                      <SelectContent className="bg-black/70 backdrop-blur-md text-white">
                        <SelectItem value="Indrapuri">Indrapuri</SelectItem>
                        <SelectItem value="MP Nagar">MP Nagar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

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
                      required
                      className="w-full rounded-lg p-3 bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#C34100] hover:bg-[#ff7a1f] rounded-xl text-white font-bold text-sm sm:text-base py-3 sm:py-4"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Inquiry"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>
    </div>
  );
}

// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { fetchPrograms } from "@/app/admin/programs/components/actions";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { toast } from "sonner";
// import { submitRegisterForm } from "@/app/blogs/[categorySlug]/registerForm";
// import {
//   ArrowRight,
//   BarChart3,
//   BrainCircuit,
//   BriefcaseBusiness,
//   CalendarDays,
//   CheckCircle2,
//   ChevronDown,
//   ChevronRight,
//   Code2,
//   Database,
//   GraduationCap,
//   Laptop2,
//   Layers3,
//   Rocket,
//   Smartphone,
//   Sparkles,
//   Users,
// } from "lucide-react";

// type CourseItem = {
//   _id?: string;
//   icon?: string;
//   media?: string;
//   label?: string;
//   name?: string;
// };

// type Course = {
//   _id: string;
//   title: string;
//   typeId?: string;
//   type?: string;
//   bgColor?: string;
//   textColor?: string;
//   imageURL?: string;
//   duration?: { course?: string; internship?: string; total?: string };
//   overview?: {
//     title?: string;
//     sections?: { _id?: string; heading?: string; description?: string }[];
//   };
//   projectsAndCases?: { title?: string; items?: CourseItem[] };
//   toolsAndTechnologies?: { title?: string; items?: CourseItem[] };
//   benefits?: { title?: string; items?: CourseItem[] };
// };

// interface CourseviewProps {
//   slug: string;
//   urlslug: string;
// }

// type FormDataType = {
//   name: string;
//   email: string;
//   mobile: string;
//   branch: string;
//   message: string;
//   courseInterest: string;
// };

// type TextInputKeys = "name" | "email" | "mobile";

// const overviewIcons = [
//   Code2,
//   Database,
//   Layers3,
//   Laptop2,
//   BarChart3,
//   BrainCircuit,
// ];
// const sidebarIcons = [
//   Code2,
//   Smartphone,
//   BrainCircuit,
//   BarChart3,
//   Database,
//   Layers3,
// ];

// export default function CourseTabs({ slug }: CourseviewProps) {
//   const router = useRouter();
//   const [tabs, setTabs] = useState<
//     {
//       id: string;
//       urlslug?: string;
//       label: string;
//       typeId?: string;
//       color: string;
//       textColor?: string;
//       contentBg: string;
//     }[]
//   >([]);
//   const [activeTab, setActiveTab] = useState<string | null>(null);
//   const [courses, setCourses] = useState<Course[]>([]);
//   const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [openModal, setOpenModal] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [showAllTopics, setShowAllTopics] = useState(false);
//   const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(
//     {},
//   );

//   const [formData, setFormData] = useState<FormDataType>({
//     name: "",
//     email: "",
//     mobile: "",
//     branch: "",
//     message: "",
//     courseInterest: slug,
//   });

//   const palette = [
//     { bg: "bg-blue-600", text: "text-white", contentBg: "bg-blue-500" },
//     { bg: "bg-green-600", text: "text-white", contentBg: "bg-green-500" },
//     { bg: "bg-purple-600", text: "text-white", contentBg: "bg-purple-500" },
//     { bg: "bg-amber-600", text: "text-white", contentBg: "bg-amber-500" },
//     { bg: "bg-rose-600", text: "text-white", contentBg: "bg-rose-500" },
//   ];

//   useEffect(() => {
//     const fetchAll = async () => {
//       try {
//         const coursesRes = await fetch("/api/courseschema");
//         const coursesData: Course[] = await coursesRes.json();
//         setCourses(coursesData);

//         const programs = await fetchPrograms();
//         let foundTypes: any[] = [];

//         if (Array.isArray(programs)) {
//           programs.forEach((program: any) => {
//             (program.subprograms || []).forEach((sub: any) => {
//               if (sub.slug === slug) foundTypes = sub.types || [];
//             });
//           });
//         }

//         const mapped = foundTypes.map((type: any, idx: number) => {
//           const paletteItem = palette[idx % palette.length];
//           return {
//             id: String(type.slug),
//             urlslug: String(type.urlslug || ""),
//             label: String(type.title),
//             typeId: type._id,
//             color: paletteItem.bg,
//             textColor: paletteItem.text,
//             contentBg: paletteItem.contentBg,
//           };
//         });

//         setTabs(mapped);

//         if (mapped.length) {
//           const first = mapped[0];
//           setActiveTab(first.id);
//           const match = coursesData.find((c) => {
//             const courseType = c.type?.toLowerCase().trim();
//             return (
//               courseType === first.id.toLowerCase().trim() ||
//               courseType === first.urlslug?.toLowerCase().trim() ||
//               c.typeId?.toString() === first.typeId?.toString()
//             );
//           });
//           setSelectedCourse(match || null);
//         }
//       } catch (err) {
//         console.error("Course tabs fetch error:", err);
//         toast.error("Failed to load course information");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAll();
//   }, [slug]);

//   useEffect(() => {
//     setShowAllTopics(false);
//     setExpandedTopics({});
//   }, [selectedCourse?._id]);

//   const selectCourse = (tab: (typeof tabs)[number]) => {
//     setActiveTab(tab.id);
//     const matched = courses.find((c) => {
//       const courseType = c.type?.toLowerCase().trim();
//       return (
//         courseType === tab.id.toLowerCase().trim() ||
//         courseType === tab.urlslug?.toLowerCase().trim() ||
//         c.typeId?.toString() === tab.typeId?.toString()
//       );
//     });
//     setSelectedCourse(matched || null);
//   };

//   const overviewSections = selectedCourse?.overview?.sections || [];
//   const technologyItems = selectedCourse?.toolsAndTechnologies?.items || [];
//   const benefitItems = selectedCourse?.benefits?.items || [];
//   const projectCount = selectedCourse?.projectsAndCases?.items?.length || 0;
//   const durationTotal = selectedCourse?.duration?.total || "—";
//   const visibleTopics = showAllTopics
//     ? overviewSections
//     : overviewSections.slice(0, 4);
//   const hiddenTopicCount = Math.max(overviewSections.length - 4, 0);

//   const { overviewPrefix, titleLead, titleAccent } = useMemo(() => {
//     const courseTitle = selectedCourse?.title || "";
//     const words = courseTitle.split(" ");
//     return {
//       titleLead: words.slice(0, -1).join(" ") || courseTitle,
//       titleAccent: words.length > 1 ? words.at(-1) : "",
//     };
//   }, [selectedCourse]);

//   const handleChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >,
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name as keyof FormDataType]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const res = await submitRegisterForm(formData);
//       if (res.success) {
//         toast.success(res.message || "Form submitted successfully!");
//         setFormData({
//           name: "",
//           email: "",
//           mobile: "",
//           branch: "",
//           message: "",
//           courseInterest: slug,
//         });
//         setOpenModal(false);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Unable to submit inquiry");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#050b29] px-3 py-6 text-white sm:px-5 lg:px-8">
//         <div className="mx-auto max-w-[1500px] animate-pulse space-y-5">
//           <div className="h-36 rounded-3xl bg-white/10" />
//           <div className="grid gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
//             <div className="h-[620px] rounded-3xl bg-white/10" />
//             <div className="h-[720px] rounded-3xl bg-white/10" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#050b29] px-3 py-6 text-white sm:px-5 lg:px-8 xl:px-10">
//       <div className="pointer-events-none absolute left-1/3 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
//       <div className="pointer-events-none absolute right-0 top-[45%] h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

//       <div className="relative mx-auto grid max-w-[1500px] gap-5 lg:grid-cols-[290px_minmax(0,1fr)] xl:gap-7">
//         <aside className="min-w-0 lg:pt-3">
//           <div className="mb-4 flex items-center gap-3 px-1">
//             <span className="h-5 w-1 rounded-full bg-[#ff7418]" />
//             <h2 className="text-lg font-bold tracking-tight sm:text-xl">
//               Explore Our Courses
//             </h2>
//           </div>

//           <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
//             {tabs.map((tab, index) => {
//               const Icon = sidebarIcons[index % sidebarIcons.length];
//               const active = activeTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => selectCourse(tab)}
//                   className={`group relative flex min-w-[235px] items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 lg:min-w-0 ${
//                     active
//                       ? "border-[#ff7a18] bg-gradient-to-r from-[#49271e] to-[#181a3d] shadow-[0_0_24px_rgba(255,116,24,0.28)]"
//                       : "border-white/15 bg-[#091338] hover:border-white/30 hover:bg-[#0d1946]"
//                   }`}
//                 >
//                   <span
//                     className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
//                       active
//                         ? "bg-[#ff7418] text-white"
//                         : "bg-[#10204f] text-white/80"
//                     }`}
//                   >
//                     <Icon className="h-6 w-6" />
//                   </span>
//                   <span className="min-w-0 flex-1">
//                     <span className="block text-sm font-bold leading-5 sm:text-base">
//                       {tab.label}
//                     </span>
//                     {active && (
//                       <span className="mt-1 block text-xs font-medium text-[#ff9a54]">
//                         Popular Choice
//                       </span>
//                     )}
//                   </span>
//                   <ChevronRight className="h-5 w-5 shrink-0 text-white/60 group-hover:text-[#ff8b38]" />
//                 </button>
//               );
//             })}
//           </div>
//         </aside>

//         <main className="min-w-0">
//           {!selectedCourse ? (
//             <div className="flex min-h-[520px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-white/50">
//               Select a course to view details
//             </div>
//           ) : (
//             <div className="space-y-5">
//               <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#10277a] via-[#17236c] to-[#25145e] shadow-[0_18px_60px_rgba(0,0,0,0.28)]">
//                 <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5" />
//                 <div className="absolute right-24 top-10 h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_20px_rgba(244,114,182,0.9)]" />
//                 <div className="absolute right-12 top-20 h-1.5 w-1.5 rounded-full bg-cyan-300" />

//                 <div className="relative p-5 sm:p-7">
//                   <div className="flex min-w-0 items-center gap-4 sm:gap-6">
//                     <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl sm:h-24 sm:w-24">
//                       <CalendarDays className="h-12 w-12 text-[#f47a24] sm:h-14 sm:w-14" />
//                     </div>
//                     <div className="min-w-0">
//                       <div className="mb-1 flex items-center gap-2 text-sm font-medium text-[#ff9a54]">
//                         Duration <span className="h-px w-7 bg-[#ff8a3d]" />
//                       </div>
//                       <div className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
//                         {durationTotal} Months
//                       </div>
//                       <p className="mt-1 text-sm text-white/65 sm:text-base">
//                         Comprehensive Learning Journey
//                       </p>
//                     </div>
//                   </div>

//                   {selectedCourse.imageURL && (
//                     <div className="pointer-events-none absolute bottom-3 right-8 hidden h-36 w-36 items-center justify-center xl:flex">
//                       <Image
//                         src={selectedCourse.imageURL}
//                         alt=""
//                         fill
//                         className="object-contain drop-shadow-[0_12px_25px_rgba(0,0,0,0.3)]"
//                       />
//                     </div>
//                   )}
//                 </div>

//                 <div className="grid grid-cols-2 border-t border-white/15 sm:grid-cols-4">
//                   {[
//                     {
//                       icon: Rocket,
//                       value: `${projectCount}+`,
//                       label: "Projects",
//                     },
//                     {
//                       icon: GraduationCap,
//                       value: `${overviewSections.length}+`,
//                       label: "Topics",
//                     },
//                     { icon: Code2, value: "Hands-on", label: "Training" },
//                     {
//                       icon: BriefcaseBusiness,
//                       value: "Placement",
//                       label: "Assistance",
//                     },
//                   ].map(({ icon: StatIcon, value, label }) => (
//                     <div
//                       key={label}
//                       className="flex items-center gap-2 border-white/15 px-4 py-4 sm:justify-center sm:border-r last:border-r-0"
//                     >
//                       <StatIcon className="h-5 w-5 shrink-0 text-[#ff8a3d]" />
//                       <div>
//                         <div className="text-sm font-semibold sm:text-base">
//                           {value}
//                         </div>
//                         <div className="text-[11px] text-white/55 sm:text-xs">
//                           {label}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </section>

//               <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
//                 {/* Compact dark overview panel */}
//                 <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0c1740] via-[#0a1437] to-[#101d4a] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.24)] sm:p-6 lg:p-7">
//                   <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-orange-500/5 blur-3xl" />

//                   <div className="relative mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-5">
//                     <div className="min-w-0">
//                       <div className="text-sm font-semibold uppercase tracking-[0.16em] text-[#ff9a54]">
//                         What You’ll Learn
//                       </div>
//                       <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[34px]">
//                         {titleLead}{" "}
//                         <span className="text-[#f26f21]">{titleAccent}</span>
//                       </h1>
//                       <div className="mt-3 h-1 w-10 rounded-full bg-[#f26f21]" />
//                     </div>
//                     <div className="hidden shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/60 sm:block">
//                       {overviewSections.length} topics
//                     </div>
//                   </div>

//                   <div className="relative grid gap-3 sm:grid-cols-2">
//                     {visibleTopics.map((section, index) => {
//                       const Icon = overviewIcons[index % overviewIcons.length];
//                       const key = section._id || `${index}-${section.heading}`;
//                       const expanded = !!expandedTopics[key];
//                       const description = section.description || "";
//                       const isLong = description.length > 105;

//                       return (
//                         <button
//                           key={key}
//                           type="button"
//                           onClick={() => {
//                             if (!isLong) return;
//                             setExpandedTopics((prev) => ({
//                               ...prev,
//                               [key]: !prev[key],
//                             }));
//                           }}
//                           className="group min-w-0 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left transition-all duration-200 hover:border-[#ff7418]/45 hover:bg-white/[0.055] hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
//                         >
//                           <div className="flex items-start gap-3">
//                             <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/15 bg-orange-500/10 text-[#ff8a3d]">
//                               <Icon className="h-5 w-5" />
//                             </span>
//                             <div className="min-w-0 flex-1">
//                               <div className="flex items-start justify-between gap-2">
//                                 <h3 className="text-sm font-bold leading-5 text-white sm:text-[15px]">
//                                   {section.heading}
//                                 </h3>
//                                 {isLong && (
//                                   <ChevronDown
//                                     className={`mt-0.5 h-4 w-4 shrink-0 text-white/40 transition-transform ${expanded ? "rotate-180" : ""}`}
//                                   />
//                                 )}
//                               </div>
//                               <p
//                                 className={`mt-1.5 text-xs leading-5 text-white/55 sm:text-[13px] ${
//                                   expanded ? "" : "line-clamp-2"
//                                 }`}
//                               >
//                                 {description}
//                               </p>
//                               {isLong && !expanded && (
//                                 <span className="mt-2 block text-[11px] font-semibold text-[#ff984e]">
//                                   Read more
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {hiddenTopicCount > 0 && (
//                     <button
//                       type="button"
//                       onClick={() => setShowAllTopics((prev) => !prev)}
//                       className="relative mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.025] py-3 text-sm font-semibold text-white/70 transition hover:border-[#ff7418]/50 hover:text-white"
//                     >
//                       {showAllTopics
//                         ? "Show fewer topics"
//                         : `View ${hiddenTopicCount} more topic${hiddenTopicCount > 1 ? "s" : ""}`}
//                       <ChevronDown
//                         className={`h-4 w-4 transition-transform ${showAllTopics ? "rotate-180" : ""}`}
//                       />
//                     </button>
//                   )}
//                 </section>

//                 <div className="space-y-5">
//                   <section className="rounded-3xl border border-white/10 bg-[#0b163d] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-6">
//                     <div className="flex items-center justify-between gap-3">
//                       <h2 className="text-xl font-bold sm:text-2xl">
//                         Technologies You’ll Master
//                       </h2>
//                       <Sparkles className="h-5 w-5 shrink-0 text-[#ff8a3d]" />
//                     </div>
//                     <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
//                       {technologyItems.map((item, index) => (
//                         <div
//                           key={item._id || index}
//                           className="flex min-h-[82px] min-w-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0e1c49] px-2 py-3 text-center transition hover:-translate-y-0.5 hover:border-[#ff7418]/60"
//                         >
//                           {item.media || item.icon ? (
//                             <img
//                               src={item.media || item.icon}
//                               alt={item.name || "Technology"}
//                               className="h-9 w-14 object-contain"
//                             />
//                           ) : (
//                             <Code2 className="h-8 w-8 text-[#ff8a3d]" />
//                           )}
//                           <span className="mt-2 line-clamp-1 text-xs font-medium text-white/90">
//                             {item.name || item.label}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </section>

//                   <section className="rounded-3xl border border-white/10 bg-[#0b163d] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:p-6">
//                     <h2 className="text-xl font-bold sm:text-2xl">
//                       Why Learn With Cybrom?
//                     </h2>
//                     <div className="mt-4 space-y-3">
//                       {benefitItems.map((item, index) => (
//                         <div
//                           key={item._id || index}
//                           className="flex items-center gap-3"
//                         >
//                           {item.icon ? (
//                             <img
//                               src={item.icon}
//                               alt=""
//                               className="h-7 w-7 shrink-0 object-contain"
//                             />
//                           ) : (
//                             <CheckCircle2 className="h-6 w-6 shrink-0 text-[#ff8a3d]" />
//                           )}
//                           <span className="text-sm leading-5 text-white/90 sm:text-[15px]">
//                             {item.label}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </section>
//                 </div>
//               </div>

//               <div className="flex flex-col justify-center gap-3 pt-1 sm:flex-row">
//                 <button
//                   type="button"
//                   onClick={() => router.push(`/${slug}/${selectedCourse.type}`)}
//                   className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#ff7418] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(255,116,24,0.25)] transition hover:bg-[#ff842e] sm:text-base"
//                 >
//                   Explore This Course <ArrowRight className="h-5 w-5" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setOpenModal(true)}
//                   className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#ff7418] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#ff7418]/10 sm:text-base"
//                 >
//                   Request a Call Back <Users className="h-5 w-5" />
//                 </button>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>

//       <Dialog open={openModal} onOpenChange={setOpenModal}>
//         <DialogContent className="max-h-[90vh] w-[92%] overflow-y-auto rounded-2xl border border-white/20 bg-[#081137] p-4 text-white sm:max-w-lg sm:p-6 md:p-7">
//           <DialogHeader>
//             <DialogTitle className="text-lg font-bold text-white sm:text-xl md:text-2xl">
//               Inquiry Form
//             </DialogTitle>
//             <p className="mt-1 text-xs text-gray-300 sm:text-sm">
//               Please fill out the form below and we’ll reach you shortly.
//             </p>
//           </DialogHeader>

//           <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
//             {(["name", "email", "mobile"] as TextInputKeys[]).map((field) => (
//               <div key={field}>
//                 <label className="mb-1 block text-xs text-gray-200 sm:text-sm">
//                   {field.charAt(0).toUpperCase() + field.slice(1)}
//                 </label>
//                 <Input
//                   type={field === "email" ? "email" : "text"}
//                   name={field}
//                   placeholder={`Enter your ${field}`}
//                   value={formData[field]}
//                   onChange={handleChange}
//                   required
//                   className="h-10 border-white/10 bg-white/10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580] sm:h-11"
//                 />
//               </div>
//             ))}

//             <div>
//               <label className="mb-1 block text-xs text-gray-200 sm:text-sm">
//                 Branch
//               </label>
//               <Select
//                 value={formData.branch}
//                 onValueChange={(value) =>
//                   setFormData((prev) => ({ ...prev, branch: value }))
//                 }
//               >
//                 <SelectTrigger className="w-full rounded-md border-white/10 bg-black/20 text-white focus:ring-2 focus:ring-[#FFD580]">
//                   <SelectValue placeholder="Select Branch" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-[#081137] text-white">
//                   <SelectItem value="Indrapuri">Indrapuri</SelectItem>
//                   <SelectItem value="MP Nagar">MP Nagar</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div>
//               <label className="mb-1 block text-xs text-gray-200 sm:text-sm">
//                 Message
//               </label>
//               <textarea
//                 name="message"
//                 rows={4}
//                 placeholder="Write your message here..."
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//                 className="w-full rounded-lg border border-white/10 bg-white/10 p-3 text-sm text-white placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFD580]"
//               />
//             </div>

//             <Button
//               type="submit"
//               className="w-full rounded-xl bg-[#C34100] py-3 font-bold text-white hover:bg-[#ff7a1f] sm:py-4"
//               disabled={submitting}
//             >
//               {submitting ? "Submitting..." : "Submit Inquiry"}
//             </Button>
//           </form>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }