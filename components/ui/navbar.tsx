"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import { Program, SubprogramType } from "@/types/program";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { StickyBanner } from "@/components/ui/sticky-banner";
import { ShinyButton } from "@/components/ui/shiny-button";
import { AnimatePresence, motion } from "framer-motion";
// import { ChevronDown, ChevronRight, Loader2 } from "lucide-react";

// // export default function Navbar() {
// //   const router = useRouter();

// //   const [programs, setPrograms] = useState<Program[]>([]);
// //   const [hoveredProgram, setHoveredProgram] = useState<Program | null>(null);
// //   const [hoveredSubprogramType, setHoveredSubprogramType] =
// //     useState<SubprogramType | null>(null);
// //   const [isHoveringMenu, setIsHoveringMenu] = useState(false);
// //   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
// //   const [activeMobileProgram, setActiveMobileProgram] = useState<string | null>(
// //     null,
// //   );
// //   const [scrolled, setScrolled] = useState(false);
// //   const [bannerVisible, setBannerVisible] = useState(true);
// //   const [activeProgram, setActiveProgram] = useState<Program | null>(null);

// //   // loading state: stores the route/path that's loading (string key)
// //   const [loadingPath, setLoadingPath] = useState<string | null>(null);

// //   // safety timeout id for clearing loading if navigation doesn't unmount
// //   const [clearTimeoutId, setClearTimeoutId] = useState<number | null>(null);

// //   // Fetch programs
// //   useEffect(() => {
// //     fetchPrograms().then(setPrograms).catch(console.error);
// //   }, []);

// //   // Handle scroll styling
// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 50);
// //       setBannerVisible(window.scrollY < 50);
// //     };
// //     window.addEventListener("scroll", handleScroll);
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   // Hide mega menu after hover with slight delay to avoid
// //   useEffect(() => {
// //     if (!isHoveringMenu) {
// //       const timeout = setTimeout(() => {
// //         setHoveredProgram(null);
// //         setHoveredSubprogramType(null);
// //         setActiveProgram(null);
// //       }, 200);
// //       return () => clearTimeout(timeout);
// //     }
// //     // no cleanup here otherwise
// //   }, [isHoveringMenu]);

// //   // When hoveredProgram changes, set first subprogram type by default
// //   useEffect(() => {
// //     if (hoveredProgram?.subprograms?.length) {
// //       setHoveredSubprogramType(hoveredProgram.subprograms[0]);
// //     } else {
// //       setHoveredSubprogramType(null);
// //     }
// //   }, [hoveredProgram]);

// //   // Clear loading when user navigates with back/forward (popstate)
// //   useEffect(() => {
// //     const onPop = () => {
// //       setLoadingPath(null);
// //       if (clearTimeoutId) {
// //         window.clearTimeout(clearTimeoutId);
// //         setClearTimeoutId(null);
// //       }
// //     };
// //     window.addEventListener("popstate", onPop);
// //     return () => window.removeEventListener("popstate", onPop);
// //   }, [clearTimeoutId]);

// //   // helper to start loading + navigate
// //   function navigateWithLoading(href: string) {
// //     // show spinner for this href
// //     setLoadingPath(href);

// //     // safety: clear after 12s if something goes wrong
// //     const tid = window.setTimeout(() => {
// //       setLoadingPath(null);
// //       setClearTimeoutId(null);
// //     }, 12000);
// //     setClearTimeoutId(tid);

// //     // close mobile drawer if open
// //     setMobileMenuOpen(false);

// //     // perform navigation
// //     // router.push expects an absolute or relative path; we pass href as provided
// //     router.push(href);
// //   }

// //   // click handlers that map to your existing routes (keeps design)
// //   const handleProgramClick = (program: Program) => {
// //     navigateWithLoading(`/${program.slug}`);
// //   };

// //   const handleSubprogramClick = (sub: any) => {
// //     navigateWithLoading(`/${sub.slug}`);
// //   };

// //   const handleTypeClick = (subprogram: any, type: any) => {
// //     navigateWithLoading(`/${subprogram.slug}/${type.urlslug}`);
// //   };

// //   const handleShortTermClick = (programSlug: string, short: any) => {
// //     navigateWithLoading(`/${programSlug}/${short.urlslug}`);
// //   };

// //   // keep existing toggle function (unused for loading)
// //   const toggleProgram = (program: Program) => {
// //     setActiveProgram(activeProgram?.slug === program.slug ? null : program);
// //   };
// //   // const filterPrograms = programs.filter((e)=>e.slug!=="more")
// //   const filterPrograms = programs.map((program) => ({
// //     ...program,
// //     subprograms: program.subprograms?.map((sub) => ({
// //       ...sub,
// //       types: sub.types?.filter((type) => type.slug !== "bca"),
// //     })),
// //   }));
// //   const firstProgram = filterPrograms.find(
// //     (p: any) => p.slug === "fullstack-web",
// //   );
// //   const lastProgram = filterPrograms.find((p: any) => p.slug === "more"); // i made changes here for navbar

// //   const middlePrograms = programs.filter(
// //     (p: any) => p.slug !== "fullstack-web" && p.slug !== "more",
// //   );

// //   const orderedPrograms = [
// //     ...(firstProgram ? [firstProgram] : []),
// //     ...middlePrograms,
// //     ...(lastProgram ? [lastProgram] : []),
// //   ];
// //   return (
// //     <header className="w-full fixed top-0 left-0 z-50 flex flex-col transition-all duration-300">
// //       {/* Sticky Banner (unchanged) */}
// //       <div
// //         className={cn(
// //           "transition-all duration-500 overflow-hidden",
// //           bannerVisible ? "h-auto opacity-100" : "h-0 opacity-0",
// //         )}
// //       >
// //         <StickyBanner
// //           className="
// //       bg-gradient-to-b from-[#FF8533] to-[#FF8533]
// //       px-3 py-2
// //       flex items-center justify-between
// //       gap-1
// //     "
// //         >
// //           {/* LEFT: WhatsApp */}
// //           <a
// //             href="https://wa.me/9755996968"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="flex items-center gap-1 text-white text-xs font-semibold whitespace-nowrap"
// //           >
// //             <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
// //               <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0a11.93 11.93 0 0 0-8.52 3.48A11.93 11.93 0 0 0 0 12c0 2.11.55 4.1 1.6 5.88L0 24l6.3-1.65A11.88 11.88 0 0 0 12 24c3.19 0 6.18-1.24 8.52-3.48A11.93 11.93 0 0 0 24 12a11.93 11.93 0 0 0-3.48-8.52Z" />
// //             </svg>
// //             <span className="hidden sm:inline">9755996968</span>
// //           </a>

// //           {/* CENTER: Announcement */}
// //           <p className="text-white text-xs font-medium text-center flex-1 truncate">
// //             Upskill Now With Cybrom technology
// //           </p>

// //           {/* RIGHT: Social Icons */}
// //           <div className="flex gap-2 whitespace-nowrap">
// //             <a
// //               href="https://facebook.com/cybromtechnologybhopal"
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               aria-label="facebook"
// //             >
// //               <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
// //                 <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12Z" />
// //               </svg>
// //             </a>

// //             <a
// //               href="https://linkedin.com/company/cybrom-technology"
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               aria-label="linkedin"
// //             >
// //               <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
// //                 <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.3 20h-3v-10h3v10zm-1.5-11.3c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7c1 0 1.7.8 1.7 1.7s-.8 1.7-1.7 1.7zm13.8 11.3h-3v-5.6c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.7v5.8h-3v-10h3v1.3c.4-.7 1.2-1.7 2.9-1.7 2.1 0 3.7 1.4 3.7 4.4v6z" />
// //               </svg>
// //             </a>
// //           </div>
// //         </StickyBanner>
// //       </div>

// //       {/* Main Navbar (two-line on md using flex-col md:flex-row) - design preserved */}
// //       <nav
// //         className={cn(
// //           "flex flex-col md:flex-row md:items-center justify-between transition-all duration-300 z-50 backdrop-blur-sm px-4 md:px-12",
// //           scrolled
// //             ? "bg-white/90 py-3 md:py-3 w-full md:w-[90%] md:mx-auto rounded-none md:rounded-full shadow-md"
// //             : "bg-white/65 py-4 md:py-4 w-full md:w-full shadow-none",
// //         )}
// //       >
// //         {/* Left: Logo + mobile toggle */}
// //         <div className="flex items-center justify-between w-full md:w-auto">
// //           <Link href="/" className="flex items-center">
// //             <Image
// //               src="/images/logo.svg"
// //               alt="Logo"
// //               loading="lazy"
// //               width={scrolled ? 90 : 110}
// //               height={scrolled ? 30 : 35}
// //               className="w-auto h-auto"
// //             />
// //           </Link>

// //           {/* Mobile Toggle (keeps original icon/text) */}
// //           <button
// //             className="md:hidden text-2xl text-gray-700 ml-2"
// //             onClick={() => setMobileMenuOpen(true)}
// //             aria-label="open mobile menu"
// //           >
// //             ☰
// //           </button>
// //         </div>

// //         {/* Center: Menu (wraps to two lines when there are many items AND md layout keeps two-line look) */}
// //         <ul className="hidden md:flex items-center justify-center gap-3 flex-1 mt-2 md:mt-0 flex-wrap">
// //           {orderedPrograms?.map((program: any) => (
// //             <li
// //               key={program._id}
// //               onMouseEnter={() => {
// //                 setHoveredProgram(program);
// //                 setActiveProgram(program);
// //                 setIsHoveringMenu(true);
// //               }}
// //               onMouseLeave={() => {
// //                 setIsHoveringMenu(false);
// //               }}
// //             >
// //               {/* keep button look; clicking shows loader beside text */}
// //               {hoveredProgram?.slug !== "more" ? (
// //                 <button
// //                   onClick={() => handleProgramClick(program)}
// //                   className={cn(
// //                     "flex items-center cursor-pointer gap-1 px-2 py-2 rounded-md text-slate-800 font-semibold transition text-md",
// //                     activeProgram?.slug === program.slug && isHoveringMenu
// //                       ? "bg-blue-100"
// //                       : "hover:bg-blue-100",
// //                   )}
// //                 >
// //                   {program.title}
// //                   {/* loader shown when clicked */}
// //                   {loadingPath === `/${program.slug}` ? (
// //                     <Loader2 className="ml-1 h-4 w-4 animate-spin text-blue-600" />
// //                   ) : (
// //                     <ChevronDown
// //                       className={cn(
// //                         "transition-transform duration-300 ml-0.5",
// //                         activeProgram?.slug === program.slug && isHoveringMenu
// //                           ? "rotate-180"
// //                           : "rotate-0",
// //                       )}
// //                       size={14}
// //                     />
// //                   )}
// //                 </button>
// //               ) : (
// //                 <span className="flex items-center gap-1 px-2 py-2 text-slate-800 font-semibold text-md">
// //                   {program.title}
// //                   <ChevronDown
// //                     className={cn(
// //                       "transition-transform duration-300 ml-0.5",
// //                       activeProgram?.slug === program.slug && isHoveringMenu
// //                         ? "rotate-180"
// //                         : "rotate-0",
// //                     )}
// //                     size={14}
// //                   />
// //                 </span>
// //               )}
// //             </li>
// //           ))}
// //         </ul>

// //         {/* Right: Contact (keeps original ShinyButton and styling) */}
// //         <div className="flex items-center gap-3 mt-2 md:mt-0">
// //           <Link href="/contacts">
// //             <ShinyButton className="hidden sm:inline-flex px-4 py-2.5 bg-[#DB5616] rounded-xl justify-center items-center shadow-[0px_4px_15px_rgba(0,0,0,0.15),inset_0px_4px_4px_rgba(255,255,255,0.35),inset_0px_-4px_4px_rgba(0,0,0,0.3)] text-white text-base font-bold leading-normal transition-all duration-200 ease-in-out hover:brightness-110 active:translate-y-[2px]">
// //               Contact Us
// //             </ShinyButton>
// //           </Link>
// //         </div>
// //       </nav>

// //       {/* Dropdown Section (hover-based, unchanged structure) */}
// //       <AnimatePresence>
// //         {hoveredProgram && (
// //           <motion.section
// //             className={cn(
// //               "hidden md:flex absolute rounded-2xl left-1/2 -translate-x-1/2 w-full md:w-2/3 bg-white shadow-xl border border-gray-200 z-50 overflow-hidden",
// //               scrolled ? "top-[63px]" : "top-[128px]",
// //             )}
// //             onMouseEnter={() => setIsHoveringMenu(true)}
// //             onMouseLeave={() => {
// //               setIsHoveringMenu(false);
// //               setHoveredProgram(null);
// //               setActiveProgram(null);
// //             }}
// //             initial={{ opacity: 0, y: -20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             exit={{ opacity: 0, y: -20 }}
// //             transition={{ duration: 0.25, ease: "easeInOut" }}
// //           >
// //             {/* Left Section: Subprograms */}
// //             <aside className="w-1/3 border-r-2 p-6 max-h-[420px] overflow-y-auto">
// //               <h2 className="text-base font-bold border-b-2 pb-2 mb-4">
// //                 {activeProgram?.title || ""}
// //               </h2>

// //               <ul className="space-y-2">
// //                 {hoveredProgram?.subprograms?.map((sub: any) => (
// //                   <li key={sub.slug}>
// //                     <button
// //                       onClick={() => handleSubprogramClick(sub)}
// //                       onMouseEnter={() => setHoveredSubprogramType(sub)}
// //                       className={cn(
// //                         "flex items-start justify-between cursor-pointer w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-blue-100 transition",
// //                         hoveredSubprogramType?.slug === sub.slug &&
// //                           "bg-blue-100",
// //                       )}
// //                     >
// //                       <span className="text-left leading-snug">
// //                         {sub.title}
// //                       </span>

// //                       {loadingPath === `/${sub.slug}` ? (
// //                         <Loader2 className="h-4 w-4 animate-spin text-blue-600 mt-1 mr-2 shrink-0" />
// //                       ) : (
// //                         <ChevronRight className="mt-1 shrink-0" size={16} />
// //                       )}
// //                     </button>
// //                   </li>
// //                 ))}
// //               </ul>

// //               {Array.isArray(hoveredProgram?.shorttermprograms) &&
// //                 hoveredProgram.shorttermprograms.length > 0 && (
// //                   <>
// //                     <h2 className="text-base font-bold border-b-2 pb-2 mt-6 mb-3">
// //                       Short-Term Programs
// //                     </h2>

// //                     <ul className="space-y-2">
// //                       {hoveredProgram.shorttermprograms.map((short: any) => (
// //                         <li key={short.slug}>
// //                           <button
// //                             onClick={() =>
// //                               handleShortTermClick(hoveredProgram.slug, short)
// //                             }
// //                             className="flex items-center justify-between w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-orange-300 transition"
// //                           >
// //                             <span>{short.title}</span>

// //                             {loadingPath ===
// //                             `/${hoveredProgram.slug}/${short.urlslug}` ? (
// //                               <Loader2 className="h-4 w-4 animate-spin text-orange-600 mr-2" />
// //                             ) : null}
// //                           </button>
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   </>
// //                 )}
// //             </aside>

// //             {/* Right Section: Types */}
// //             <section className="w-2/3 p-6 max-h-[420px] overflow-y-auto">
// //               <h2 className="text-base font-bold border-b-2 pb-2 mb-4">
// //                 {hoveredSubprogramType?.title || ""}
// //               </h2>

// //               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 {hoveredSubprogramType?.types?.map((type: any) => {
// //                   return (
// //                     <li key={type.slug}>
// //                       <button
// //                         onClick={() =>
// //                           handleTypeClick(hoveredSubprogramType, type)
// //                         }
// //                         className="flex items-center gap-3 p-4 hover:bg-blue-100 rounded-lg text-slate-800 transition w-full text-left"
// //                       >
// //                         {type.imageUrl && (
// //                           <img
// //                             src={type.imageUrl}
// //                             alt={type.title}
// //                             width={32}
// //                             height={32}
// //                             className="w-8 h-8 object-contain"
// //                           />
// //                         )}
// //                         <div className="flex flex-col w-full">
// //                           <div className="flex items-center justify-between">
// //                             <p className="text-sm font-semibold">
// //                               {type.title}
// //                             </p>
// //                             {/* loader if this specific type path is loading */}
// //                             {loadingPath ===
// //                             `/${hoveredSubprogramType.slug}/${type.urlslug}` ? (
// //                               <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
// //                             ) : null}
// //                           </div>
// //                           <p className="text-xs text-gray-500">
// //                             {hoveredProgram?.title}
// //                           </p>
// //                         </div>
// //                       </button>
// //                     </li>
// //                   );
// //                 })}
// //               </ul>
// //             </section>
// //           </motion.section>
// //         )}
// //       </AnimatePresence>
// //       <AnimatePresence>
// //         {/* {hoveredProgram?.slug === "more" && (
// //   <motion.section
// //     className={cn(
// //       "hidden md:flex absolute rounded-2xl left-1/2 -translate-x-1/2 w-full md:w-2/3 bg-white shadow-xl z-50 overflow-hidden",
// //       scrolled ? "top-[63px]" : "top-[128px]"
// //     )}
// //     onMouseEnter={() => setIsHoveringMenu(true)}
// //     onMouseLeave={() => {
// //       setIsHoveringMenu(false);
// //       setHoveredProgram(null);
// //       setActiveProgram(null);
// //     }}
// //     initial={{ opacity: 0, y: -20 }}
// //     animate={{ opacity: 1, y: 0 }}
// //     exit={{ opacity: 0, y: -20 }}
// //     transition={{ duration: 0.25, ease: "easeInOut" }}
// //   >
// //   <aside className="p-6 max-h-[420px] overflow-y-auto">
// //   <h2 className="text-base font-bold pb-2 mb-4">
// //     {activeProgram?.title || ""}
// //   </h2>

// //   <ul className="columns-2 gap-4">
// //     {hoveredProgram.subprograms?.map((sub: any) => (
// //       <li key={sub.slug} className="break-inside-avoid mb-2">
// //         <button
// //           onClick={() => handleSubprogramClick(sub)}
// //           onMouseEnter={() => setHoveredSubprogramType(sub)}
// //           className={cn(
// //             "flex items-center justify-between w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-blue-100 transition",
// //             hoveredSubprogramType?.slug === sub.slug && "bg-blue-100"
// //           )}
// //         >
// //           <span>{sub.title}</span>
// //           {loadingPath === `/${sub.slug}` ? (
// //             <Loader2 className="h-4 w-4 animate-spin text-blue-600 mr-2" />
// //           ) : (
// //             <ChevronRight size={16} />
// //           )}
// //         </button>
// //       </li>
// //     ))}
// //   </ul>
// // </aside>

// //   </motion.section>
// // )} */}
// //       </AnimatePresence>

// //       {/* Mobile Drawer */}
// //       {mobileMenuOpen && (
// //         <>
// //           <div
// //             className="fixed inset-0 bg-black/40 z-40"
// //             onClick={() => setMobileMenuOpen(false)}
// //           />

// //           <aside className="fixed top-0 left-0 w-72 h-full bg-white text-slate-800 z-50 shadow-lg p-6 overflow-y-auto border-r border-gray-200">
// //             {/* Header */}
// //             <header className="flex justify-between items-center mb-6">
// //               <Image
// //                 src="/images/logo.svg"
// //                 alt="Logo"
// //                 width={120}
// //                 height={40}
// //                 loading="lazy"
// //               />
// //               <button
// //                 onClick={() => setMobileMenuOpen(false)}
// //                 className="text-2xl font-bold text-gray-700"
// //                 aria-label="close mobile menu"
// //               >
// //                 ✕
// //               </button>
// //             </header>

// //             <nav className="flex flex-col space-y-2">
// //               {programs.map((program) => (
// //                 <div
// //                   key={program._id}
// //                   className="border rounded-lg overflow-hidden"
// //                 >
// //                   <div className="flex justify-between items-center bg-gray-50 hover:bg-gray-100">
// //                     {/* Program link (click shows loader) */}
// //                     <button
// //                       onClick={() => {
// //                         handleProgramClick(program);
// //                         setMobileMenuOpen(false);
// //                       }}
// //                       className="flex-1 px-4 py-3 text-left font-semibold block"
// //                     >
// //                       <span className="inline-flex items-center gap-2">
// //                         {program.title}
// //                         {loadingPath === `/${program.slug}` && (
// //                           <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
// //                         )}
// //                       </span>
// //                     </button>

// //                     {/* Toggle button for expanding subprograms */}
// //                     <button
// //                       className="px-4 py-3 text-gray-700 font-bold"
// //                       onClick={() =>
// //                         setActiveMobileProgram((prev) =>
// //                           prev === program._id ? null : program._id,
// //                         )
// //                       }
// //                       aria-label={`toggle ${program.title}`}
// //                     >
// //                       {activeMobileProgram === program._id ? "−" : "+"}
// //                     </button>
// //                   </div>

// //                   {/* Subprograms */}
// //                   {activeMobileProgram === program._id && (
// //                     <div className="bg-white px-4 py-2 space-y-2">
// //                       {program.subprograms?.map((sub) => (
// //                         <div key={sub.slug}>
// //                           {/* Subprogram link */}
// //                           <button
// //                             onClick={() => {
// //                               handleSubprogramClick(sub);
// //                               setMobileMenuOpen(false);
// //                             }}
// //                             className="text-sm font-semibold block w-full text-left"
// //                           >
// //                             <span className="inline-flex items-center gap-2">
// //                               {sub.title}
// //                               {loadingPath === `/${sub.slug}` && (
// //                                 <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
// //                               )}
// //                             </span>
// //                           </button>

// //                           {/* Types */}
// //                           <ul className="ml-3 mt-1 space-y-1 border-l border-gray-300 pl-3">
// //                             {sub.types?.map((type) => (
// //                               <li key={type.slug}>
// //                                 <button
// //                                   onClick={() => {
// //                                     handleTypeClick(sub, type);
// //                                     setMobileMenuOpen(false);
// //                                   }}
// //                                   className="block text-sm text-gray-700"
// //                                 >
// //                                   <span className="inline-flex items-center gap-2">
// //                                     {type.title}
// //                                     {loadingPath ===
// //                                       `/${sub.slug}/${type.urlslug}` && (
// //                                       <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
// //                                     )}
// //                                   </span>
// //                                 </button>
// //                               </li>
// //                             ))}
// //                           </ul>
// //                         </div>
// //                       ))}

// //                       {/* Short-term programs */}
// //                       {program.shorttermprograms?.length > 0 && (
// //                         <div className="mt-2">
// //                           <p className="text-sm font-semibold mb-1">
// //                             Short-Term Programs
// //                           </p>
// //                           <ul className="space-y-1">
// //                             {program.shorttermprograms.map((short) => (
// //                               <li key={short.slug}>
// //                                 <button
// //                                   onClick={() => {
// //                                     handleShortTermClick(program.slug, short);
// //                                     setMobileMenuOpen(false);
// //                                   }}
// //                                   className="block text-sm text-gray-700"
// //                                 >
// //                                   <span className="inline-flex items-center gap-2">
// //                                     {short.title}
// //                                     {loadingPath ===
// //                                       `/${program.slug}/${short.urlslug}` && (
// //                                       <Loader2 className="inline h-4 w-4 animate-spin text-orange-600" />
// //                                     )}
// //                                   </span>
// //                                 </button>
// //                               </li>
// //                             ))}
// //                           </ul>
// //                         </div>
// //                       )}
// //                     </div>
// //                   )}
// //                 </div>
// //               ))}

// //               {/* Contact button */}
// //               <div className="mt-4">
// //                 <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
// //                   <ShinyButton className="w-full justify-center">
// //                     Contact Us
// //                   </ShinyButton>
// //                 </Link>
// //               </div>
// //             </nav>
// //           </aside>
// //         </>
// //       )}
// //     </header>
// //   );
// // }
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import { fetchPrograms } from "@/app/admin/programs/components/actions";
// import { Program, SubprogramType } from "@/types/program";
// import Link from "next/link";
// import Image from "next/image";
// import { cn } from "@/lib/utils";
// import { StickyBanner } from "@/components/ui/sticky-banner";
// import { ShinyButton } from "@/components/ui/shiny-button";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   ChevronDown,
//   ChevronRight,
//   Loader2,
//   Menu,
//   X,
// } from "lucide-react";

// export default function Navbar() {
//   const router = useRouter();

//   const [programs, setPrograms] = useState<Program[]>([]);
//   const [hoveredProgram, setHoveredProgram] = useState<Program | null>(null);
//   const [hoveredSubprogramType, setHoveredSubprogramType] =
//     useState<SubprogramType | null>(null);
//   const [isHoveringMenu, setIsHoveringMenu] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeMobileProgram, setActiveMobileProgram] = useState<string | null>(
//     null,
//   );
//   const [scrolled, setScrolled] = useState(false);
//   const [bannerVisible, setBannerVisible] = useState(true);
//   const [activeProgram, setActiveProgram] = useState<Program | null>(null);
//   const [loadingPath, setLoadingPath] = useState<string | null>(null);
//   const [clearTimeoutId, setClearTimeoutId] = useState<number | null>(null);

//   useEffect(() => {
//     fetchPrograms().then(setPrograms).catch(console.error);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 50;
//       setScrolled(isScrolled);
//       setBannerVisible(window.scrollY < 50);
//     };

//     handleScroll();
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     if (!isHoveringMenu) {
//       const timeout = window.setTimeout(() => {
//         setHoveredProgram(null);
//         setHoveredSubprogramType(null);
//         setActiveProgram(null);
//       }, 180);

//       return () => window.clearTimeout(timeout);
//     }
//   }, [isHoveringMenu]);

//   useEffect(() => {
//     if (hoveredProgram?.subprograms?.length) {
//       setHoveredSubprogramType(hoveredProgram.subprograms[0]);
//     } else {
//       setHoveredSubprogramType(null);
//     }
//   }, [hoveredProgram]);

//   useEffect(() => {
//     const onPop = () => {
//       setLoadingPath(null);
//       if (clearTimeoutId) {
//         window.clearTimeout(clearTimeoutId);
//         setClearTimeoutId(null);
//       }
//     };

//     window.addEventListener("popstate", onPop);
//     return () => window.removeEventListener("popstate", onPop);
//   }, [clearTimeoutId]);

//   useEffect(() => {
//     return () => {
//       if (clearTimeoutId) window.clearTimeout(clearTimeoutId);
//     };
//   }, [clearTimeoutId]);

//   useEffect(() => {
//     if (!mobileMenuOpen) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [mobileMenuOpen]);

//   function navigateWithLoading(href: string) {
//     setLoadingPath(href);

//     if (clearTimeoutId) window.clearTimeout(clearTimeoutId);

//     const tid = window.setTimeout(() => {
//       setLoadingPath(null);
//       setClearTimeoutId(null);
//     }, 12000);

//     setClearTimeoutId(tid);
//     setMobileMenuOpen(false);
//     setActiveMobileProgram(null);
//     router.push(href);
//   }

//   const handleProgramClick = (program: Program) => {
//     navigateWithLoading(`/${program.slug}`);
//   };

//   const handleSubprogramClick = (sub: any) => {
//     navigateWithLoading(`/${sub.slug}`);
//   };

//   const handleTypeClick = (subprogram: any, type: any) => {
//     navigateWithLoading(`/${subprogram.slug}/${type.urlslug}`);
//   };

//   const handleShortTermClick = (programSlug: string, short: any) => {
//     navigateWithLoading(`/${programSlug}/${short.urlslug}`);
//   };

//   const filterPrograms = useMemo(
//     () =>
//       programs.map((program) => ({
//         ...program,
//         subprograms: program.subprograms?.map((sub) => ({
//           ...sub,
//           types: sub.types?.filter((type) => type.slug !== "bca"),
//         })),
//       })),
//     [programs],
//   );

//   const orderedPrograms = useMemo(() => {
//     const firstProgram = filterPrograms.find(
//       (program) => program.slug === "fullstack-web",
//     );
//     const lastProgram = filterPrograms.find(
//       (program) => program.slug === "more",
//     );
//     const middlePrograms = filterPrograms.filter(
//       (program) => program.slug !== "fullstack-web" && program.slug !== "more",
//     );

//     return [
//       ...(firstProgram ? [firstProgram] : []),
//       ...middlePrograms,
//       ...(lastProgram ? [lastProgram] : []),
//     ];
//   }, [filterPrograms]);

//   const selectedProgram = activeProgram ?? hoveredProgram;
//   const selectedSubprogram = hoveredSubprogramType;
//   const isMoreMenu = selectedProgram?.slug === "more";

//   const openProgramMenu = (program: Program) => {
//     setHoveredProgram(program);
//     setActiveProgram(program);
//     setIsHoveringMenu(true);
//   };

//   const closeProgramMenu = () => {
//     setIsHoveringMenu(false);
//   };

//   return (
//     <header className="fixed inset-x-0 top-0 z-50 flex w-full flex-col">
//       {/* Announcement bar */}
//       <div
//         className={cn(
//           "overflow-hidden transition-all duration-500",
//           bannerVisible ? "h-auto opacity-100" : "h-0 opacity-0",
//         )}
//       >
//         <StickyBanner className="flex items-center justify-between gap-2 bg-[#FF8533] px-3 py-2">
//           <a
//             href="https://wa.me/9755996968"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-white"
//             aria-label="WhatsApp 9755996968"
//           >
//             <svg
//               className="h-4 w-4 fill-white"
//               viewBox="0 0 24 24"
//               aria-hidden="true"
//             >
//               <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0a11.93 11.93 0 0 0-8.52 3.48A11.93 11.93 0 0 0 0 12c0 2.11.55 4.1 1.6 5.88L0 24l6.3-1.65A11.88 11.88 0 0 0 12 24c3.19 0 6.18-1.24 8.52-3.48A11.93 11.93 0 0 0 24 12a11.93 11.93 0 0 0-3.48-8.52Z" />
//             </svg>
//             <span className="hidden sm:inline">9755996968</span>
//           </a>

//           <p className="flex-1 truncate text-center text-xs font-medium text-white">
//             Upskill Now With Cybrom technology
//           </p>

//           <div className="flex items-center gap-2 whitespace-nowrap">
//             <a
//               href="https://facebook.com/cybromtechnologybhopal"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Facebook"
//               className="transition-opacity hover:opacity-80"
//             >
//               <svg
//                 className="h-4 w-4 fill-white"
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12Z" />
//               </svg>
//             </a>
//             <a
//               href="https://linkedin.com/company/cybrom-technology"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="LinkedIn"
//               className="transition-opacity hover:opacity-80"
//             >
//               <svg
//                 className="h-4 w-4 fill-white"
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.3 20h-3v-10h3v10zm-1.5-11.3c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7c1 0 1.7.8 1.7 1.7s-.8 1.7-1.7 1.7zm13.8 11.3h-3v-5.6c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.7v5.8h-3v-10h3v1.3c.4-.7 1.2-1.7 2.9-1.7 2.1 0 3.7 1.4 3.7 4.4v6z" />
//               </svg>
//             </a>
//           </div>
//         </StickyBanner>
//       </div>

//       {/* Main navbar */}
//       <nav
//         className={cn(
//           "relative z-50 mx-auto flex w-full items-center justify-between px-4 transition-all duration-300 md:px-8 xl:px-12",
//           scrolled
//             ? "max-w-[1500px] rounded-2xl border border-slate-200/80 bg-white/95 py-2.5 shadow-[0_12px_35px_rgba(15,23,42,0.10)] backdrop-blur-xl md:mt-2 md:rounded-full"
//             : "bg-white/90 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl",
//         )}
//         onMouseLeave={closeProgramMenu}
//       >
//         {/* Logo */}
//         <div className="flex shrink-0 items-center">
//           <Link href="/" className="flex items-center" aria-label="Cybrom home">
//             <Image
//               src="/images/logo.svg"
//               alt="Cybrom"
//               width={scrolled ? 92 : 112}
//               height={scrolled ? 30 : 36}
//               priority
//               className="h-auto w-auto transition-all duration-300"
//             />
//           </Link>
//         </div>

//         {/* Desktop navigation */}
//         <div className="hidden flex-1 items-center justify-center px-5 lg:flex">
//           <ul className="flex items-center gap-1.5">
//             {orderedPrograms.map((program: any) => {
//               const isActive = selectedProgram?.slug === program.slug;
//               const isMore = program.slug === "more";

//               return (
//                 <li
//                   key={program._id}
//                   onMouseEnter={() => openProgramMenu(program)}
//                   className="relative"
//                 >
//                   {isMore ? (
//                     <button
//                       type="button"
//                       onClick={() => openProgramMenu(program)}
//                       aria-expanded={isActive}
//                       className={cn(
//                         "group flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200",
//                         isActive
//                           ? "bg-slate-100 text-slate-950"
//                           : "hover:bg-slate-100 hover:text-slate-950",
//                       )}
//                     >
//                       {program.title}
//                       <ChevronDown
//                         size={14}
//                         className={cn(
//                           "transition-transform duration-200",
//                           isActive && "rotate-180",
//                         )}
//                       />
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={() => handleProgramClick(program)}
//                       aria-expanded={isActive}
//                       className={cn(
//                         "group flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200",
//                         isActive
//                           ? "bg-blue-50 text-slate-950"
//                           : "hover:bg-blue-50 hover:text-slate-950",
//                       )}
//                     >
//                       <span>{program.title}</span>
//                       {loadingPath === `/${program.slug}` ? (
//                         <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
//                       ) : (
//                         <ChevronDown
//                           size={14}
//                           className={cn(
//                             "transition-transform duration-200",
//                             isActive && "rotate-180",
//                           )}
//                         />
//                       )}
//                     </button>
//                   )}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         {/* Desktop contact */}
//         <div className="hidden shrink-0 lg:flex">
//           <Link href="/contacts">
//             <ShinyButton className="rounded-xl bg-[#DB5616] px-5 py-2.5 text-sm font-bold text-white shadow-[0_5px_18px_rgba(219,86,22,0.25)] transition-all duration-200 hover:brightness-110 active:translate-y-[1px]">
//               Contact Us
//             </ShinyButton>
//           </Link>
//         </div>

//         {/* Mobile trigger */}
//         <button
//           type="button"
//           className="rounded-xl p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
//           onClick={() => setMobileMenuOpen(true)}
//           aria-label="Open navigation menu"
//           aria-expanded={mobileMenuOpen}
//         >
//           <Menu size={26} />
//         </button>
//       </nav>

//       {/* Desktop mega menu */}
//       <AnimatePresence>
//         {selectedProgram && (
//           <motion.section
//             key={selectedProgram.slug}
//             initial={{ opacity: 0, y: -8, scale: 0.985 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.985 }}
//             transition={{ duration: 0.18, ease: "easeOut" }}
//             className={cn(
//               "absolute left-1/2 hidden w-[min(1180px,calc(100%-32px))] -translate-x-1/2 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] lg:block",
//               scrolled ? "top-[76px]" : "top-[132px]",
//             )}
//             onMouseEnter={() => setIsHoveringMenu(true)}
//             onMouseLeave={() => {
//               setIsHoveringMenu(false);
//             }}
//           >
//             {isMoreMenu ? (
//               <div className="p-7">
//                 <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-5">
//                   <div>
//                     <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
//                       Explore Cybrom
//                     </p>
//                     <h2 className="text-2xl font-bold tracking-tight text-slate-950">
//                       More Programs
//                     </h2>
//                   </div>
//                   <span className="hidden text-sm text-slate-500 sm:block">
//                     Explore every learning path in one place.
//                   </span>
//                 </div>

//                 <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
//                   {selectedProgram.subprograms?.map((sub: any) => (
//                     <button
//                       key={sub.slug}
//                       type="button"
//                       onClick={() => handleSubprogramClick(sub)}
//                       onMouseEnter={() => setHoveredSubprogramType(sub)}
//                       className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
//                     >
//                       <span>
//                         <span className="block text-sm font-bold text-slate-900">
//                           {sub.title}
//                         </span>
//                         <span className="mt-1 block text-xs text-slate-500">
//                           {sub.types?.length || 0} learning options
//                         </span>
//                       </span>
//                       {loadingPath === `/${sub.slug}` ? (
//                         <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
//                       ) : (
//                         <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <div className="grid min-h-[360px] grid-cols-[280px_1fr]">
//                 {/* Left: tracks */}
//                 <aside className="border-r border-slate-200 bg-slate-50/70 p-6">
//                   <div className="mb-5 border-b border-slate-200 pb-4">
//                     <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
//                       Learning Track
//                     </p>
//                     <h2 className="text-lg font-bold tracking-tight text-slate-950">
//                       {selectedProgram.title}
//                     </h2>
//                   </div>

//                   <div className="space-y-1.5">
//                     {selectedProgram.subprograms?.map((sub: any) => {
//                       const active = selectedSubprogram?.slug === sub.slug;

//                       return (
//                         <button
//                           key={sub.slug}
//                           type="button"
//                           onClick={() => handleSubprogramClick(sub)}
//                           onMouseEnter={() => setHoveredSubprogramType(sub)}
//                           className={cn(
//                             "group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all",
//                             active
//                               ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
//                               : "text-slate-700 hover:bg-white hover:text-slate-950",
//                           )}
//                         >
//                           <span className="pr-2 text-sm font-semibold leading-snug">
//                             {sub.title}
//                           </span>

//                           {loadingPath === `/${sub.slug}` ? (
//                             <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
//                           ) : (
//                             <ChevronRight
//                               size={16}
//                               className={cn(
//                                 "shrink-0 text-slate-400 transition-transform",
//                                 active && "translate-x-0.5 text-blue-600",
//                               )}
//                             />
//                           )}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {/* {Array.isArray(selectedProgram.shorttermprograms) &&
//                     selectedProgram.shorttermprograms.length > 0 && ( */}
//                 </aside>

//                 {/* Right: courses/types */}
//                 <section className="p-7">
//                   <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
//                     <div>
//                       <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
//                         Programs
//                       </p>
//                       <h3 className="text-xl font-bold tracking-tight text-slate-950">
//                         {selectedSubprogram?.title || "Choose a learning track"}
//                       </h3>
//                     </div>
//                     {selectedSubprogram && (
//                       <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 sm:inline-flex">
//                         {selectedSubprogram.types?.length || 0} options
//                       </span>
//                     )}
//                   </div>

//                   {selectedSubprogram?.types?.length ? (
//                     <div className="grid max-h-[330px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
//                       {selectedSubprogram.types.map((type: any) => (
//                         <button
//                           key={type.slug}
//                           type="button"
//                           onClick={() =>
//                             handleTypeClick(selectedSubprogram, type)
//                           }
//                           className="group flex min-h-[86px] items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/60 hover:shadow-sm"
//                         >
//                           {type.imageUrl ? (
//                             <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
//                               <img
//                                 src={type.imageUrl}
//                                 alt=""
//                                 width={32}
//                                 height={32}
//                                 className="h-8 w-8 object-contain"
//                               />
//                             </span>
//                           ) : (
//                             <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                               <ArrowRight size={17} />
//                             </span>
//                           )}

//                           <span className="min-w-0 flex-1">
//                             <span className="flex items-center justify-between gap-2">
//                               <span className="truncate text-sm font-bold text-slate-900">
//                                 {type.title}
//                               </span>
//                               {loadingPath ===
//                               `/${selectedSubprogram.slug}/${type.urlslug}` ? (
//                                 <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
//                               ) : (
//                                 <ChevronRight
//                                   size={15}
//                                   className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600"
//                                 />
//                               )}
//                             </span>
//                             <span className="mt-1 block truncate text-xs text-slate-500">
//                               {selectedProgram.title}
//                             </span>
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 text-center">
//                       <div>
//                         <p className="font-semibold text-slate-800">
//                           Select a learning track
//                         </p>
//                         <p className="mt-1 text-sm text-slate-500">
//                           Choose an option from the left to view its programs.
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                   {Array.isArray(selectedSubprogram?.shorttermprograms) &&
//                     selectedSubprogram.shorttermprograms.length > 0 && (
//                       <div className="mt-6 border-t border-slate-200 pt-5">
//                         <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-600">
//                           Short-Term
//                         </p>
//                         <div className="space-y-1">
//                           {selectedSubprogram.shorttermprograms.map(
//                             (short: any) => (
//                               <button
//                                 key={short.slug}
//                                 type="button"
//                                 onClick={() =>
//                                   handleShortTermClick(
//                                     selectedProgram.slug,
//                                     short,
//                                   )
//                                 }
//                                 className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-700"
//                               >
//                                 <span>{short.title}</span>
//                                 {loadingPath ===
//                                 `/${selectedProgram.slug}/${short.urlslug}` ? (
//                                   <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
//                                 ) : null}
//                               </button>
//                             ),
//                           )}
//                         </div>
//                       </div>
//                     )}
//                 </section>
//               </div>
//             )}
//           </motion.section>
//         )}
//       </AnimatePresence>

//       {/* Mobile drawer */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-[60] bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
//               onClick={() => setMobileMenuOpen(false)}
//             />

//             <motion.aside
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ duration: 0.22, ease: "easeOut" }}
//               className="fixed right-0 top-0 z-[70] flex h-dvh w-[min(390px,92vw)] flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl lg:hidden"
//             >
//               <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
//                 <Link
//                   href="/"
//                   onClick={() => setMobileMenuOpen(false)}
//                   aria-label="Cybrom home"
//                 >
//                   <Image
//                     src="/images/logo.svg"
//                     alt="Cybrom"
//                     width={116}
//                     height={38}
//                     priority
//                     className="h-auto w-auto"
//                   />
//                 </Link>
//                 <button
//                   type="button"
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100"
//                   aria-label="Close navigation menu"
//                 >
//                   <X size={23} />
//                 </button>
//               </header>

//               <div className="flex-1 overflow-y-auto px-4 py-5">
//                 <p className="mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
//                   Explore Programs
//                 </p>

//                 <nav className="space-y-2">
//                   {orderedPrograms.map((program: any) => {
//                     const expanded = activeMobileProgram === program._id;

//                     return (
//                       <div
//                         key={program._id}
//                         className="overflow-hidden rounded-2xl border border-slate-200"
//                       >
//                         <div className="flex items-center bg-slate-50/70">
//                           <button
//                             type="button"
//                             onClick={() => handleProgramClick(program)}
//                             className="flex-1 px-4 py-3.5 text-left text-sm font-bold text-slate-900"
//                           >
//                             <span className="inline-flex items-center gap-2">
//                               {program.title}
//                               {loadingPath === `/${program.slug}` && (
//                                 <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
//                               )}
//                             </span>
//                           </button>

//                           <button
//                             type="button"
//                             className="border-l border-slate-200 px-4 py-3.5 text-slate-600"
//                             onClick={() =>
//                               setActiveMobileProgram((prev) =>
//                                 prev === program._id ? null : program._id,
//                               )
//                             }
//                             aria-label={`${expanded ? "Collapse" : "Expand"} ${program.title}`}
//                             aria-expanded={expanded}
//                           >
//                             <ChevronDown
//                               size={18}
//                               className={cn(
//                                 "transition-transform",
//                                 expanded && "rotate-180",
//                               )}
//                             />
//                           </button>
//                         </div>

//                         <AnimatePresence initial={false}>
//                           {expanded && (
//                             <motion.div
//                               initial={{ height: 0, opacity: 0 }}
//                               animate={{ height: "auto", opacity: 1 }}
//                               exit={{ height: 0, opacity: 0 }}
//                               className="overflow-hidden"
//                             >
//                               <div className="space-y-4 border-t border-slate-200 bg-white px-4 py-4">
//                                 {program.subprograms?.map((sub: any) => (
//                                   <div key={sub.slug}>
//                                     <button
//                                       type="button"
//                                       onClick={() => handleSubprogramClick(sub)}
//                                       className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-800"
//                                     >
//                                       <span>{sub.title}</span>
//                                       {loadingPath === `/${sub.slug}` ? (
//                                         <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
//                                       ) : (
//                                         <ChevronRight
//                                           size={16}
//                                           className="text-slate-400"
//                                         />
//                                       )}
//                                     </button>

//                                     {sub.types?.length > 0 && (
//                                       <ul className="ml-2 mt-2 space-y-1 border-l border-slate-200 pl-3">
//                                         {sub.types.map((type: any) => (
//                                           <li key={type.slug}>
//                                             <button
//                                               type="button"
//                                               onClick={() => {
//                                                 handleTypeClick(sub, type);
//                                                 setMobileMenuOpen(false);
//                                               }}
//                                               className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
//                                             >
//                                               <span>{type.title}</span>
//                                               {loadingPath ===
//                                               `/${sub.slug}/${type.urlslug}` ? (
//                                                 <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
//                                               ) : null}
//                                             </button>
//                                           </li>
//                                         ))}
//                                       </ul>
//                                     )}
//                                   </div>
//                                 ))}

//                                 {program.shorttermprograms?.length > 0 && (
//                                   <div className="border-t border-slate-200 pt-4">
//                                     <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-600">
//                                       Short-Term Programs
//                                     </p>
//                                     <div className="space-y-1">
//                                       {program.shorttermprograms.map(
//                                         (short: any) => (
//                                           <button
//                                             key={short.slug}
//                                             type="button"
//                                             onClick={() => {
//                                               handleShortTermClick(
//                                                 program.slug,
//                                                 short,
//                                               );
//                                               setMobileMenuOpen(false);
//                                             }}
//                                             className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-slate-600 hover:bg-orange-50 hover:text-orange-700"
//                                           >
//                                             <span>{short.title}</span>
//                                             {loadingPath ===
//                                             `/${program.slug}/${short.urlslug}` ? (
//                                               <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-600" />
//                                             ) : null}
//                                           </button>
//                                         ),
//                                       )}
//                                     </div>
//                                   </div>
//                                 )}
//                               </div>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     );
//                   })}
//                 </nav>

//                 <Link
//                   href="/contact"
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="mt-5 block"
//                 >
//                   <ShinyButton className="w-full justify-center rounded-xl bg-[#DB5616] py-3 text-sm font-bold text-white">
//                     Contact Us
//                   </ShinyButton>
//                 </Link>
//               </div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Loader2,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();

  const [programs, setPrograms] = useState<Program[]>([]);
  const [hoveredProgram, setHoveredProgram] = useState<Program | null>(null);
  const [hoveredSubprogramType, setHoveredSubprogramType] =
    useState<SubprogramType | null>(null);
  const [isHoveringMenu, setIsHoveringMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileProgram, setActiveMobileProgram] = useState<string | null>(
    null,
  );
  const [scrolled, setScrolled] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [activeProgram, setActiveProgram] = useState<Program | null>(null);
  const [loadingPath, setLoadingPath] = useState<string | null>(null);
  const [clearTimeoutId, setClearTimeoutId] = useState<number | null>(null);

  useEffect(() => {
    fetchPrograms().then(setPrograms).catch(console.error);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
      setBannerVisible(window.scrollY < 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHoveringMenu) {
      const timeout = window.setTimeout(() => {
        setHoveredProgram(null);
        setHoveredSubprogramType(null);
        setActiveProgram(null);
      }, 180);

      return () => window.clearTimeout(timeout);
    }
  }, [isHoveringMenu]);

  useEffect(() => {
    if (hoveredProgram?.subprograms?.length) {
      setHoveredSubprogramType(hoveredProgram.subprograms[0]);
    } else {
      setHoveredSubprogramType(null);
    }
  }, [hoveredProgram]);

  useEffect(() => {
    const onPop = () => {
      setLoadingPath(null);
      if (clearTimeoutId) {
        window.clearTimeout(clearTimeoutId);
        setClearTimeoutId(null);
      }
    };

    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [clearTimeoutId]);

  useEffect(() => {
    return () => {
      if (clearTimeoutId) window.clearTimeout(clearTimeoutId);
    };
  }, [clearTimeoutId]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  function navigateWithLoading(href: string) {
    setLoadingPath(href);

    if (clearTimeoutId) window.clearTimeout(clearTimeoutId);

    const tid = window.setTimeout(() => {
      setLoadingPath(null);
      setClearTimeoutId(null);
    }, 12000);

    setClearTimeoutId(tid);
    setMobileMenuOpen(false);
    setActiveMobileProgram(null);
    router.push(href);
  }

  const handleProgramClick = (program: Program) => {
    navigateWithLoading(`/${program.slug}`);
  };

  const handleSubprogramClick = (sub: any) => {
    navigateWithLoading(`/${sub.slug}`);
  };

  const handleTypeClick = (subprogram: any, type: any) => {
    navigateWithLoading(`/${subprogram.slug}/${type.urlslug}`);
  };

  const handleShortTermClick = (programSlug: string, short: any) => {
    navigateWithLoading(`/${programSlug}/${short.urlslug}`);
  };

  const filterPrograms = useMemo(
    () =>
      programs.map((program) => ({
        ...program,
        subprograms: program.subprograms?.map((sub) => ({
          ...sub,
          types: sub.types?.filter((type) => type.slug !== "bca"),
        })),
      })),
    [programs],
  );

  const orderedPrograms = useMemo(() => {
    const firstProgram = filterPrograms.find(
      (program) => program.slug === "fullstack-web",
    );
    const lastProgram = filterPrograms.find(
      (program) => program.slug === "more",
    );
    const middlePrograms = filterPrograms.filter(
      (program) => program.slug !== "fullstack-web" && program.slug !== "more",
    );

    return [
      ...(firstProgram ? [firstProgram] : []),
      ...middlePrograms,
      ...(lastProgram ? [lastProgram] : []),
    ];
  }, [filterPrograms]);

  const selectedProgram = activeProgram ?? hoveredProgram;
  const selectedSubprogram = hoveredSubprogramType;
  const shortTermPrograms = selectedSubprogram?.shorttermprograms ?? [];
  const isMoreMenu = selectedProgram?.slug === "more";

  const openProgramMenu = (program: Program) => {
    setHoveredProgram(program);
    setActiveProgram(program);
    setIsHoveringMenu(true);
  };

  const closeProgramMenu = () => {
    setIsHoveringMenu(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex w-full flex-col">
      {/* Announcement bar */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-500",
          bannerVisible ? "h-auto opacity-100" : "h-0 opacity-0",
        )}
      >
        <StickyBanner className="flex items-center justify-between gap-2 bg-[#FF8533] px-3 py-2">
          <a
            href="https://wa.me/9755996968"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-white"
            aria-label="WhatsApp 9755996968"
          >
            <svg
              className="h-4 w-4 fill-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0a11.93 11.93 0 0 0-8.52 3.48A11.93 11.93 0 0 0 0 12c0 2.11.55 4.1 1.6 5.88L0 24l6.3-1.65A11.88 11.88 0 0 0 12 24c3.19 0 6.18-1.24 8.52-3.48A11.93 11.93 0 0 0 24 12a11.93 11.93 0 0 0-3.48-8.52Z" />
            </svg>
            <span className="hidden sm:inline">9755996968</span>
          </a>

          <p className="flex-1 truncate text-center text-xs font-medium text-white">
            Upskill Now With Cybrom technology
          </p>

          <div className="flex items-center gap-2 whitespace-nowrap">
            <a
              href="https://facebook.com/cybromtechnologybhopal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-opacity hover:opacity-80"
            >
              <svg
                className="h-4 w-4 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12Z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/company/cybrom-technology"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-80"
            >
              <svg
                className="h-4 w-4 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.3 20h-3v-10h3v10zm-1.5-11.3c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7c1 0 1.7.8 1.7 1.7s-.8 1.7-1.7 1.7zm13.8 11.3h-3v-5.6c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.7v5.8h-3v-10h3v1.3c.4-.7 1.2-1.7 2.9-1.7 2.1 0 3.7 1.4 3.7 4.4v6z" />
              </svg>
            </a>
          </div>
        </StickyBanner>
      </div>

      {/* Main navbar */}
      <nav
        className={cn(
          "relative z-50 mx-auto flex w-full items-center justify-between px-4 transition-all duration-300 md:px-8 xl:px-12",
          scrolled
            ? "max-w-[1500px] rounded-2xl border border-slate-200/80 bg-white/95 py-2.5 shadow-[0_12px_35px_rgba(15,23,42,0.10)] backdrop-blur-xl md:mt-2 md:rounded-full"
            : "bg-white/90 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl",
        )}
        onMouseLeave={closeProgramMenu}
      >
        {/* Logo */}
        <div className="flex shrink-0 items-center">
          <Link href="/" className="flex items-center" aria-label="Cybrom home">
            <Image
              src="/images/logo.svg"
              alt="Cybrom"
              width={scrolled ? 92 : 112}
              height={scrolled ? 30 : 36}
              priority
              className="h-auto w-auto transition-all duration-300"
            />
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="hidden flex-1 items-center justify-center px-5 lg:flex">
          <ul className="flex items-center gap-1.5">
            {orderedPrograms.map((program: any) => {
              const isActive = selectedProgram?.slug === program.slug;
              const isMore = program.slug === "more";

              return (
                <li
                  key={program._id}
                  onMouseEnter={() => openProgramMenu(program)}
                  className="relative"
                >
                  {isMore ? (
                    <button
                      type="button"
                      onClick={() => openProgramMenu(program)}
                      aria-expanded={isActive}
                      className={cn(
                        "group flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200",
                        isActive
                          ? "bg-slate-100 text-slate-950"
                          : "hover:bg-slate-100 hover:text-slate-950",
                      )}
                    >
                      {program.title}
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200",
                          isActive && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleProgramClick(program)}
                      aria-expanded={isActive}
                      className={cn(
                        "group flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200",
                        isActive
                          ? "bg-blue-50 text-slate-950"
                          : "hover:bg-blue-50 hover:text-slate-950",
                      )}
                    >
                      <span>{program.title}</span>
                      {loadingPath === `/${program.slug}` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                      ) : (
                        <ChevronDown
                          size={14}
                          className={cn(
                            "transition-transform duration-200",
                            isActive && "rotate-180",
                          )}
                        />
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Desktop contact */}
        <div className="hidden shrink-0 lg:flex">
          <Link href="/contacts">
            <ShinyButton className="rounded-xl bg-[#DB5616] px-5 py-2.5 text-sm font-bold text-white shadow-[0_5px_18px_rgba(219,86,22,0.25)] transition-all duration-200 hover:brightness-110 active:translate-y-[1px]">
              Contact Us
            </ShinyButton>
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          className="rounded-xl p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={26} />
        </button>
      </nav>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.section
            key={selectedProgram.slug}
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute left-1/2 hidden w-[min(1180px,calc(100%-32px))] -translate-x-1/2 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] lg:block",
              scrolled ? "top-[76px]" : "top-[132px]",
            )}
            onMouseEnter={() => setIsHoveringMenu(true)}
            onMouseLeave={() => {
              setIsHoveringMenu(false);
            }}
          >
            {isMoreMenu ? (
              <div className="p-7">
                <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
                      Explore Cybrom
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                      More Programs
                    </h2>
                  </div>
                  <span className="hidden text-sm text-slate-500 sm:block">
                    Explore every learning path in one place.
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
                  {selectedProgram.subprograms?.map((sub: any) => (
                    <button
                      key={sub.slug}
                      type="button"
                      onClick={() => handleSubprogramClick(sub)}
                      onMouseEnter={() => setHoveredSubprogramType(sub)}
                      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
                    >
                      <span>
                        <span className="block text-sm font-bold text-slate-900">
                          {sub.title}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {sub.types?.length || 0} learning options
                        </span>
                      </span>
                      {loadingPath === `/${sub.slug}` ? (
                        <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid min-h-[360px] grid-cols-[280px_1fr]">
                {/* Left: tracks */}
                <aside className="border-r border-slate-200 bg-slate-50/70 p-6">
                  <div className="mb-5 border-b border-slate-200 pb-4">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
                      Learning Track
                    </p>
                    <h2 className="text-lg font-bold tracking-tight text-slate-950">
                      {selectedProgram.title}
                    </h2>
                  </div>

                  <div className="space-y-1.5">
                    {selectedProgram.subprograms?.map((sub: any) => {
                      const active = selectedSubprogram?.slug === sub.slug;

                      return (
                        <button
                          key={sub.slug}
                          type="button"
                          onClick={() => handleSubprogramClick(sub)}
                          onMouseEnter={() => setHoveredSubprogramType(sub)}
                          className={cn(
                            "group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all",
                            active
                              ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
                              : "text-slate-700 hover:bg-white hover:text-slate-950",
                          )}
                        >
                          <span className="pr-2 text-sm font-semibold leading-snug">
                            {sub.title}
                          </span>

                          {loadingPath === `/${sub.slug}` ? (
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
                          ) : (
                            <ChevronRight
                              size={16}
                              className={cn(
                                "shrink-0 text-slate-400 transition-transform",
                                active && "translate-x-0.5 text-blue-600",
                              )}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Right: courses/types */}
                <section className="p-7">
                  <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
                        Programs
                      </p>
                      <h3 className="text-xl font-bold tracking-tight text-slate-950">
                        {selectedSubprogram?.title || "Choose a learning track"}
                      </h3>
                    </div>
                    {selectedSubprogram && (
                      <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 sm:inline-flex">
                        {selectedSubprogram.types?.length || 0} options
                      </span>
                    )}
                  </div>

                  {selectedSubprogram?.types?.length ? (
                    <div className="grid max-h-[330px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                      {selectedSubprogram.types.map((type: any) => (
                        <button
                          key={type.slug}
                          type="button"
                          onClick={() =>
                            handleTypeClick(selectedSubprogram, type)
                          }
                          className="group flex min-h-[86px] items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/60 hover:shadow-sm"
                        >
                          {type.imageUrl ? (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
                              <img
                                src={type.imageUrl}
                                alt=""
                                width={32}
                                height={32}
                                className="h-8 w-8 object-contain"
                              />
                            </span>
                          ) : (
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                              <ArrowRight size={17} />
                            </span>
                          )}

                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-bold text-slate-900">
                                {type.title}
                              </span>
                              {loadingPath ===
                              `/${selectedSubprogram.slug}/${type.urlslug}` ? (
                                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
                              ) : (
                                <ChevronRight
                                  size={15}
                                  className="shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600"
                                />
                              )}
                            </span>
                            <span className="mt-1 block truncate text-xs text-slate-500">
                              {selectedProgram.title}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 text-center">
                      <div>
                        <p className="font-semibold text-slate-800">
                          Select a learning track
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          Choose an option from the left to view its programs.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* {selectedSubprogram?.shorttermprograms?.length > 0 && (
                    <div className="mt-7 border-t border-slate-200 pt-6">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
                              Short-Term
                            </p>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-slate-800">
                            Quick skill programs
                          </p>
                        </div>

                        <span className="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-600">
                          {selectedSubprogram?.shorttermprograms?.length ?? 0}{" "}
                          programs
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {selectedSubprogram?.shorttermprograms?.map(
                          (short: any) => (
                            <button
                              key={short.slug}
                              type="button"
                              onClick={() =>
                                handleShortTermClick(
                                  selectedProgram.slug,
                                  short,
                                )
                              }
                              className="group relative flex min-h-[82px] items-center gap-3 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-[0_10px_30px_rgba(249,115,22,0.10)]"
                            >
                              <span className="absolute left-0 top-0 h-full w-1 bg-orange-500 opacity-80 transition-all group-hover:w-1.5" />

                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-white text-orange-600 shadow-sm">
                                <ArrowRight size={16} />
                              </span>

                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-orange-700">
                                  {short.title}
                                </span>
                                <span className="mt-1 block truncate text-xs leading-5 text-slate-500">
                                  {short.description ||
                                    "Short-term skill program"}
                                </span>
                              </span>

                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-slate-300 shadow-sm ring-1 ring-slate-100 transition-all group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
                                {loadingPath ===
                                `/${selectedProgram.slug}/${short.urlslug}` ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <ChevronRight size={14} />
                                )}
                              </span>
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  )} */}
                  {shortTermPrograms.length > 0 && (
                    <div className="mt-7 border-t border-slate-200 pt-6">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

                            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
                              Short-Term
                            </p>
                          </div>

                          <p className="mt-1 text-sm font-semibold text-slate-800">
                            Quick skill programs
                          </p>
                        </div>

                        <span className="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-600">
                          {shortTermPrograms.length} programs
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {shortTermPrograms.map((short: any) => (
                          <button
                            key={short.slug}
                            type="button"
                            onClick={() =>
                              handleShortTermClick(selectedProgram!.slug, short)
                            }
                            className="group relative flex min-h-[82px] items-center gap-3 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-[0_10px_30px_rgba(249,115,22,0.10)]"
                          >
                            <span className="absolute left-0 top-0 h-full w-1 bg-orange-500 opacity-80 transition-all group-hover:w-1.5" />

                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-white text-orange-600 shadow-sm">
                              <ArrowRight size={16} />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-orange-700">
                                {short.title}
                              </span>

                              <span className="mt-1 block truncate text-xs leading-5 text-slate-500">
                                {short.description ||
                                  "Short-term skill program"}
                              </span>
                            </span>

                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-slate-300 shadow-sm ring-1 ring-slate-100 transition-all group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
                              {loadingPath ===
                              `/${selectedProgram!.slug}/${short.urlslug}` ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <ChevronRight size={14} />
                              )}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed right-0 top-0 z-[70] flex h-dvh w-[min(390px,92vw)] flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl lg:hidden"
            >
              <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Cybrom home"
                >
                  <Image
                    src="/images/logo.svg"
                    alt="Cybrom"
                    width={116}
                    height={38}
                    priority
                    className="h-auto w-auto"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100"
                  aria-label="Close navigation menu"
                >
                  <X size={23} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <p className="mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Explore Programs
                </p>

                <nav className="space-y-2">
                  {orderedPrograms.map((program: any) => {
                    const expanded = activeMobileProgram === program._id;

                    return (
                      <div
                        key={program._id}
                        className="overflow-hidden rounded-2xl border border-slate-200"
                      >
                        <div className="flex items-center bg-slate-50/70">
                          <button
                            type="button"
                            onClick={() => handleProgramClick(program)}
                            className="flex-1 px-4 py-3.5 text-left text-sm font-bold text-slate-900"
                          >
                            <span className="inline-flex items-center gap-2">
                              {program.title}
                              {loadingPath === `/${program.slug}` && (
                                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                              )}
                            </span>
                          </button>

                          <button
                            type="button"
                            className="border-l border-slate-200 px-4 py-3.5 text-slate-600"
                            onClick={() =>
                              setActiveMobileProgram((prev) =>
                                prev === program._id ? null : program._id,
                              )
                            }
                            aria-label={`${expanded ? "Collapse" : "Expand"} ${program.title}`}
                            aria-expanded={expanded}
                          >
                            <ChevronDown
                              size={18}
                              className={cn(
                                "transition-transform",
                                expanded && "rotate-180",
                              )}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-4 border-t border-slate-200 bg-white px-4 py-4">
                                {program.subprograms?.map((sub: any) => (
                                  <div key={sub.slug}>
                                    <button
                                      type="button"
                                      onClick={() => handleSubprogramClick(sub)}
                                      className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-800"
                                    >
                                      <span>{sub.title}</span>
                                      {loadingPath === `/${sub.slug}` ? (
                                        <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                                      ) : (
                                        <ChevronRight
                                          size={16}
                                          className="text-slate-400"
                                        />
                                      )}
                                    </button>

                                    {sub.types?.length > 0 && (
                                      <ul className="ml-2 mt-2 space-y-1 border-l border-slate-200 pl-3">
                                        {sub.types.map((type: any) => (
                                          <li key={type.slug}>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                handleTypeClick(sub, type);
                                                setMobileMenuOpen(false);
                                              }}
                                              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
                                            >
                                              <span>{type.title}</span>
                                              {loadingPath ===
                                              `/${sub.slug}/${type.urlslug}` ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                                              ) : null}
                                            </button>
                                          </li>
                                        ))}
                                      </ul>
                                    )}

                                    {sub.shorttermprograms?.length > 0 && (
                                      <div className="mt-3 border-t border-slate-200 pt-3">
                                        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-600">
                                          Short-Term Programs
                                        </p>
                                        <div className="space-y-1">
                                          {sub.shorttermprograms.map(
                                            (short: any) => (
                                              <button
                                                key={short.slug}
                                                type="button"
                                                onClick={() => {
                                                  handleShortTermClick(
                                                    program.slug,
                                                    short,
                                                  );
                                                  setMobileMenuOpen(false);
                                                }}
                                                className="flex w-full items-center justify-between rounded-xl border border-orange-100 bg-orange-50/50 px-3 py-2.5 text-left text-sm font-semibold text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-700"
                                              >
                                                <span className="truncate">
                                                  {short.title}
                                                </span>
                                                {loadingPath ===
                                                `/${program.slug}/${short.urlslug}` ? (
                                                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-orange-600" />
                                                ) : (
                                                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                                                )}
                                              </button>
                                            ),
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </nav>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-5 block"
                >
                  <ShinyButton className="w-full justify-center rounded-xl bg-[#DB5616] py-3 text-sm font-bold text-white">
                    Contact Us
                  </ShinyButton>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
