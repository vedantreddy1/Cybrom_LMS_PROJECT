// // // // "use client";

// // // // import { useState } from "react";
// // // // import Image from "next/image";
// // // // import { motion } from "framer-motion";

// // // // export default function HorizontalCareerCards({
// // // //   serverCareers = [],
// // // // }: {
// // // //   serverCareers: any[];
// // // // }) {
// // // //   const [active, setActive] = useState<number>(0);
// // // //   const careers = serverCareers;

// // // //   const colors = [
// // // //     "#F9AF53",
// // // //     "#56B8E4",
// // // //     "#155C8F",
// // // //     "#D75715",
// // // //     "#117A8B",
// // // //     "#E67E22",
// // // //     "#F4E2B6",
// // // //   ];

// // // //   return (
// // // //     <>
// // // //       <h2 className="text-3xl text-center md:text-4xl font-bold text-black mb-6">
// // // //         Every student, a success story to inspire you!

// // // //       </h2>

// // // //       <section className="flex justify-center items-center py-6 w-full">
// // // //         <div className="w-full max-w-full md:max-w-[1300px] ">
// // // //           <div className="flex md:flex-row flex-col gap-3 w-full">

// // // //             {careers.map((item, i) => {
// // // //               const isActive = active === i;
// // // //               const bgColor = colors[i % colors.length];
// // // // // const imageSrc = item?.imageTop || item?.imageBottom || item?.image || null;
// // // // const activeImageSrc =
// // // //   item?.imageTop || item?.image || item?.imageBottom || null;

// // // // const inactiveImageSrc =
// // // //   item?.imageBottom || item?.image || item?.imageTop || null;
// // // //               return (
// // // //                 <motion.div
// // // //                   key={i}
// // // //                   layout
// // // //                   onClick={() => setActive(i)}
// // // //                   transition={{ layout: { duration: 0.5, ease: "easeInOut" } }}
// // // //                   className="
// // // //                     relative rounded-xl cursor-pointer overflow-hidden
// // // //                     md:flex md:flex-col text-white
// // // //                     md:h-[500px] w-full
// // // //                   "
// // // //                   style={{
// // // //                     backgroundColor: bgColor,
// // // //                     flex: isActive ? 2.5 : 1,
// // // //                   }}
// // // //                 >
// // // //                   {/* ------------------ MOBILE VIEW ------------------ */}
// // // //                   <div className="md:hidden w-full">
// // // //                     {/* ACTIVE: Big top image */}
// // // //                     {isActive ? (
// // // //                       <>
// // // //                         <div className="relative w-full bg-white rounded-b-xl p-1">
// // // //                           {/* <Image
// // // //                             src={item.imageTop || item.image}
// // // //                             alt={item.title}
// // // //                             width={800}
// // // //                             height={450}
// // // //                             sizes="(max-width:768px) 100vw, 500px"
// // // //                             className="w-full h-auto object-contain rounded-xl"
// // // //                           /> */}
// // // //                           {activeImageSrc ? (
// // // //                             <Image
// // // //                               src={activeImageSrc}
// // // //                               alt={item?.title || "Career"}
// // // //                               fill
// // // //                               sizes="64px"
// // // //                               className="object-contain"
// // // //                             />
// // // //                           ) : null}
// // // //                         </div>

// // // //                         <div className="p-4 text-center">
// // // //                           <h2 className="font-bold text-lg">{item.title}</h2>
// // // //                           <p className="text-sm mt-2">{item.description}</p>
// // // //                         </div>
// // // //                       </>
// // // //                     ) : (
// // // //                       <>
// // // //                         {/* INACTIVE: FIXED LAYOUT → row with title left + image right */}
// // // //                         <div className="flex items-center justify-between px-3 py-3 w-full">
// // // //                           {/* Title */}
// // // //                           <div className="flex-1 pr-3">
// // // //                             <h2 className="font-bold text-base text-left">
// // // //                               {item.title}
// // // //                             </h2>
// // // //                           </div>

// // // //                           {/* Small Image RIGHT ALWAYS VISIBLE */}
// // // //                           <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
// // // //                             {/* <Image
// // // //                               src={item.imageBottom || item.image}
// // // //                               alt={item.title}
// // // //                               fill
// // // //                               sizes="64px"
// // // //                               className="object-contain"
// // // //                             /> */}
// // // //                             <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
// // // //                               {inactiveImageSrc ? (
// // // //                                 <Image
// // // //                                   src={inactiveImageSrc}
// // // //                                   alt={item?.title || "Career"}
// // // //                                   fill
// // // //                                   sizes="64px"
// // // //                                   className="object-contain"
// // // //                                 />
// // // //                               ) : null}
// // // //                             </div>
// // // //                           </div>
// // // //                         </div>
// // // //                       </>
// // // //                     )}
// // // //                   </div>

// // // //                   {/* ------------------ DESKTOP VIEW ------------------ */}
// // // //                   <div className="hidden md:block relative w-full h-full">
// // // //                     {isActive ? (
// // // //                       <>
// // // //                         <div className="relative w-full h-[70%]">
// // // //                           {/* <Image
// // // //                             src={item.imageTop || item.image}
// // // //                             alt={item.title}
// // // //                             fill
// // // //                             sizes="(max-width:768px) 100vw, 600px"
// // // //                             className="object-cover"
// // // //                           /> */}
// // // //                           {activeImageSrc ? (
// // // //                             <Image
// // // //                               src={activeImageSrc}
// // // //                               alt={item?.title || "Career"}
// // // //                               fill
// // // //                               sizes="(max-width:768px) 100vw, 600px"
// // // //                               className="object-cover"
// // // //                             />
// // // //                           ) : null}
// // // //                         </div>

// // // //                         <div className="p-4 text-center">
// // // //                           <h2 className="font-bold text-lg">{item.title}</h2>
// // // //                           <p className="text-sm mt-2">{item.description}</p>
// // // //                         </div>
// // // //                       </>
// // // //                     ) : (
// // // //                       <>
// // // //                         <div className="p-4 text-center">
// // // //                           <h2 className="font-bold text-lg">{item.title}</h2>
// // // //                         </div>

// // // //                         <div className="relative w-full h-[70%]">
// // // //                           {/* <Image
// // // //                             src={item.imageBottom || item.image}
// // // //                             alt={item.title}
// // // //                             fill
// // // //                             sizes="300px"
// // // //                             className="object-cover"
// // // //                           /> */}

// // // //                           {inactiveImageSrc ? (
// // // //                             <Image
// // // //                               src={inactiveImageSrc}
// // // //                               alt={item?.title || "Career"}
// // // //                               fill
// // // //                               sizes="300px"
// // // //                               className="object-cover"
// // // //                             />
// // // //                           ) : null}
// // // //                         </div>
// // // //                       </>
// // // //                     )}
// // // //                   </div>
// // // //                 </motion.div>
// // // //               );
// // // //             })}
// // // //           </div>
// // // //         </div>
// // // //       </section>
// // // //     </>
// // // //   );
// // // // }

// // // "use client";

// // // import { useState } from "react";
// // // import Image from "next/image";
// // // import { motion } from "framer-motion";

// // // interface Career {
// // //   _id?: string;
// // //   title?: string;
// // //   description?: string;
// // //   imageTop?: string;
// // //   imageBottom?: string;
// // //   image?: string;
// // // }

// // // export default function HorizontalCareerCards({
// // //   serverCareers = [],
// // // }: {
// // //   serverCareers: Career[];
// // // }) {
// // //   const [active, setActive] = useState(0);

// // //   const careers = serverCareers;

// // //   if (!careers?.length) return null;

// // //   return (
// // //     <section className="w-full py-10 md:py-14">
// // //       {/* Heading */}
// // //       <div className="mx-auto mb-8 max-w-3xl px-5 text-center md:mb-10">
// // //         <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">
// // //           Student Success
// // //         </p>

// // //         <h2 className="text-3xl font-bold tracking-tight text-[#090D2F] md:text-4xl lg:text-[42px]">
// // //           Every student, a success story to inspire you!
// // //         </h2>

// // //         <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-500 md:text-base">
// // //           Real journeys, real growth, and real career transformations.
// // //         </p>
// // //       </div>

// // //       {/* =========================================================
// // //           DESKTOP ACCORDION
// // //       ========================================================== */}
// // //       <div className="mx-auto hidden h-[520px] w-full max-w-[1350px] px-5 md:block">
// // //         <div className="flex h-full gap-3">
// // //           {careers.map((item, index) => {
// // //             const isActive = active === index;

// // //             const image = isActive
// // //               ? item?.imageTop || item?.image || item?.imageBottom
// // //               : item?.imageBottom || item?.image || item?.imageTop;

// // //             return (
// // //               <motion.button
// // //                 key={item?._id || index}
// // //                 type="button"
// // //                 layout
// // //                 onMouseEnter={() => setActive(index)}
// // //                 initial={false}
// // //                 animate={{
// // //                   flexGrow: isActive ? 3.2 : 0.85,
// // //                 }}
// // //                 transition={{
// // //                   duration: 0.55,
// // //                   ease: [0.22, 1, 0.36, 1],
// // //                 }}
// // //                 className="
// // //                   group
// // //                   relative
// // //                   h-full
// // //                   min-w-0
// // //                   overflow-hidden
// // //                   rounded-[24px]
// // //                   bg-[#111633]
// // //                   text-left
// // //                   shadow-[0_12px_40px_rgba(9,13,47,0.12)]
// // //                   outline-none
// // //                   focus-visible:ring-2
// // //                   focus-visible:ring-orange-500
// // //                   focus-visible:ring-offset-2
// // //                 "
// // //               >
// // //                 {/* Image */}
// // //                 {image ? (
// // //                   <motion.div
// // //                     className="absolute inset-0"
// // //                     initial={false}
// // //                     animate={{
// // //                       scale: isActive ? 1 : 1.03,
// // //                     }}
// // //                     transition={{
// // //                       duration: 0.7,
// // //                       ease: [0.22, 1, 0.36, 1],
// // //                     }}
// // //                   >
// // //                     <Image
// // //                       src={image}
// // //                       alt={item?.title || "Student success story"}
// // //                       fill
// // //                       sizes="(max-width: 768px) 100vw, 600px"
// // //                       className="
// // //                         object-cover
// // //                         transition-transform
// // //                         duration-700
// // //                         ease-out
// // //                         group-hover:scale-[1.03]
// // //                       "
// // //                       priority={index === 0}
// // //                     />
// // //                   </motion.div>
// // //                 ) : (
// // //                   <div className="absolute inset-0 bg-[#172052]" />
// // //                 )}

// // //                 {/* Overall overlay */}
// // //                 <div
// // //                   className={`
// // //                     absolute
// // //                     inset-0
// // //                     transition-all
// // //                     duration-500
// // //                     ${
// // //                       isActive
// // //                         ? "bg-gradient-to-t from-[#050817]/95 via-[#050817]/25 to-transparent"
// // //                         : "bg-gradient-to-t from-[#050817]/90 via-[#050817]/20 to-[#050817]/35"
// // //                     }
// // //                   `}
// // //                 />

// // //                 {/* Active top badge */}
// // //                 <motion.div
// // //                   initial={false}
// // //                   animate={{
// // //                     opacity: isActive ? 1 : 0,
// // //                     scale: isActive ? 1 : 0.97,
// // //                     y: isActive ? 0 : 12,
// // //                   }}
// // //                   transition={{
// // //                     opacity: {
// // //                       duration: 0.45,
// // //                       ease: "easeInOut",
// // //                     },
// // //                     scale: {
// // //                       duration: 0.6,
// // //                       ease: [0.22, 1, 0.36, 1],
// // //                     },
// // //                     y: {
// // //                       duration: 0.6,
// // //                       ease: [0.22, 1, 0.36, 1],
// // //                     },
// // //                   }}
// // //                   className="
// // //                     absolute
// // //                     left-5
// // //                     top-5
// // //                     z-10
// // //                     rounded-full
// // //                     border
// // //                     border-white/20
// // //                     bg-black/25
// // //                     px-3
// // //                     py-1.5
// // //                     text-[11px]
// // //                     font-semibold
// // //                     uppercase
// // //                     tracking-wider
// // //                     text-white
// // //                     backdrop-blur-md
// // //                   "
// // //                 >
// // //                   Success Story
// // //                 </motion.div>

// // //                 {/* Card number */}
// // //                 <div
// // //                   className={`
// // //                     absolute
// // //                     right-4
// // //                     top-4
// // //                     z-10
// // //                     flex
// // //                     h-9
// // //                     w-9
// // //                     items-center
// // //                     justify-center
// // //                     rounded-full
// // //                     border
// // //                     text-xs
// // //                     font-bold
// // //                     backdrop-blur-md
// // //                     transition-all
// // //                     duration-300
// // //                     ${
// // //                       isActive
// // //                         ? "border-white/30 bg-white/15 text-white"
// // //                         : "border-white/20 bg-black/20 text-white/80"
// // //                     }
// // //                   `}
// // //                 >
// // //                   {String(index + 1).padStart(2, "0")}
// // //                 </div>

// // //                 {/* =====================================================
// // //                     CONTENT OVER IMAGE
// // //                 ====================================================== */}
// // //                 {/* =====================================================
// // //     NAME / STORY PANEL
// // // ===================================================== */}
// // //                 <div
// // //                   className={`
// // //     absolute
// // //     inset-x-0
// // //     bottom-0
// // //     z-20
// // //     border-t
// // //     border-white/10
// // //     bg-[#080C24]/80
// // //     backdrop-blur-xl
// // //     transition-all
// // //     duration-500
// // //     ${isActive ? "px-6 py-6 lg:px-7 lg:py-7" : "px-4 py-4"}
// // //   `}
// // //                 >
// // //                   <div className="flex items-end justify-between gap-4">
// // //                     <div className="min-w-0">
// // //                       <motion.h3
// // //                         initial={false}
// // //                         animate={{
// // //                           fontSize: isActive ? "28px" : "17px",
// // //                         }}
// // //                         transition={{
// // //                           duration: 0.35,
// // //                           ease: "easeOut",
// // //                         }}
// // //                         className="
// // //           truncate
// // //           font-bold
// // //           leading-tight
// // //           text-white
// // //         "
// // //                       >
// // //                         {item?.title || "Career Success"}
// // //                       </motion.h3>

// // //                       {isActive && item?.description && (
// // //                         <motion.p
// // //                           initial={{ opacity: 0, height: 0 }}
// // //                           animate={{
// // //                             opacity: 1,
// // //                             height: "auto",
// // //                           }}
// // //                           transition={{
// // //                             duration: 0.35,
// // //                             delay: 0.1,
// // //                           }}
// // //                           className="
// // //             mt-2
// // //             max-w-xl
// // //             text-sm
// // //             leading-6
// // //             text-white/70
// // //           "
// // //                         >
// // //                           {item.description}
// // //                         </motion.p>
// // //                       )}
// // //                     </div>

// // //                     {/* Arrow */}
// // //                     <motion.div
// // //                       animate={{
// // //                         rotate: isActive ? 90 : 0,
// // //                       }}
// // //                       transition={{ duration: 0.3 }}
// // //                       className="
// // //         flex
// // //         h-9
// // //         w-9
// // //         shrink-0
// // //         items-center
// // //         justify-center
// // //         rounded-full
// // //         border
// // //         border-white/20
// // //         bg-white/10
// // //         text-white
// // //         backdrop-blur-md
// // //       "
// // //                     >
// // //                       →
// // //                     </motion.div>
// // //                   </div>

// // //                   {/* Active underline */}
// // //                   {isActive && (
// // //                     <motion.div
// // //                       initial={{ width: 0, opacity: 0 }}
// // //                       animate={{ width: 42, opacity: 1 }}
// // //                       transition={{ duration: 0.4 }}
// // //                       className="
// // //         mt-4
// // //         h-[3px]
// // //         rounded-full
// // //         bg-white
// // //       "
// // //                     />
// // //                   )}
// // //                 </div>

// // //                 {/* Bottom shine */}
// // //                 <div
// // //                   className="
// // //                     pointer-events-none
// // //                     absolute
// // //                     inset-x-0
// // //                     bottom-0
// // //                     h-24
// // //                     bg-gradient-to-t
// // //                     from-black/20
// // //                     to-transparent
// // //                   "
// // //                 />
// // //               </motion.button>
// // //             );
// // //           })}
// // //         </div>
// // //       </div>

// // //       {/* =========================================================
// // //           MOBILE ACCORDION
// // //       ========================================================== */}
// // //       <div className="mx-auto flex w-full max-w-[700px] flex-col gap-3 px-4 md:hidden">
// // //         {careers.map((item, index) => {
// // //           const isActive = active === index;

// // //           const image = isActive
// // //             ? item?.imageTop || item?.image || item?.imageBottom
// // //             : item?.imageBottom || item?.image || item?.imageTop;

// // //           return (
// // //             <motion.button
// // //               key={item?._id || index}
// // //               type="button"
// // //               onMouseEnter={() => setActive(index)}
// // //               initial={false}
// // //               animate={{
// // //                 height: isActive ? 360 : 100,
// // //               }}
// // //               transition={{
// // //                 duration: 0.5,
// // //                 ease: [0.22, 1, 0.36, 1],
// // //               }}
// // //               className="
// // //                 group
// // //                 relative
// // //                 w-full
// // //                 overflow-hidden
// // //                 rounded-[20px]
// // //                 bg-[#111633]
// // //                 text-left
// // //                 shadow-[0_10px_30px_rgba(9,13,47,0.12)]
// // //               "
// // //             >
// // //               {/* Image */}
// // //               {image ? (
// // //                 <Image
// // //                   src={image}
// // //                   alt={item?.title || "Student success story"}
// // //                   fill
// // //                   sizes="100vw"
// // //                   className="object-cover"
// // //                 />
// // //               ) : (
// // //                 <div className="absolute inset-0 bg-[#172052]" />
// // //               )}

// // //               {/* Overlay */}
// // //               <div
// // //                 className={`
// // //                   absolute
// // //                   inset-0
// // //                   transition-all
// // //                   duration-500
// // //                   ${
// // //                     isActive
// // //                       ? "bg-gradient-to-t from-[#050817]/95 via-[#050817]/25 to-transparent"
// // //                       : "bg-gradient-to-r from-[#050817]/85 via-[#050817]/25 to-transparent"
// // //                   }
// // //                 `}
// // //               />

// // //               {/* Number */}
// // //               <div
// // //                 className="
// // //                   absolute
// // //                   right-4
// // //                   top-4
// // //                   z-10
// // //                   flex
// // //                   h-8
// // //                   w-8
// // //                   items-center
// // //                   justify-center
// // //                   rounded-full
// // //                   border
// // //                   border-white/20
// // //                   bg-black/20
// // //                   text-xs
// // //                   font-bold
// // //                   text-white
// // //                   backdrop-blur-md
// // //                 "
// // //               >
// // //                 {String(index + 1).padStart(2, "0")}
// // //               </div>

// // //               {/* Content */}
// // //               <div className="absolute inset-x-0 bottom-0 z-10 p-5">
// // //                 <h3
// // //                   className={`
// // //                     font-bold
// // //                     text-white
// // //                     transition-all
// // //                     duration-300
// // //                     ${isActive ? "text-2xl" : "text-base"}
// // //                   `}
// // //                 >
// // //                   {item?.title || "Career Success"}
// // //                 </h3>

// // //                 <motion.p
// // //                   initial={false}
// // //                   animate={{
// // //                     opacity: isActive ? 1 : 0,
// // //                     height: isActive ? "auto" : 0,
// // //                     marginTop: isActive ? 8 : 0,
// // //                   }}
// // //                   className="
// // //                     overflow-hidden
// // //                     text-sm
// // //                     leading-6
// // //                     text-white/75
// // //                   "
// // //                 >
// // //                   {item?.description}
// // //                 </motion.p>
// // //               </div>
// // //             </motion.button>
// // //           );
// // //         })}
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";
// // import { motion } from "framer-motion";

// // interface Career {
// //   title?: string;
// //   role?: string;
// //   description?: string;
// //   imageTop?: string;
// //   imageBottom?: string;
// //   image?: string;
// // }

// // export default function HorizontalCareerCards({
// //   serverCareers = [],
// // }: {
// //   serverCareers: Career[];
// // }) {
// //   const [active, setActive] = useState<number | null>(0);

// //   const careers = serverCareers;

// //   const cardThemes = [
// //     {
// //       bg: "from-[#172554] via-[#1e3a8a] to-[#0f172a]",
// //       glow: "rgba(59,130,246,0.35)",
// //       accent: "#60a5fa",
// //     },
// //     {
// //       bg: "from-[#7c2d12] via-[#c2410c] to-[#431407]",
// //       glow: "rgba(249,115,22,0.4)",
// //       accent: "#fb923c",
// //     },
// //     {
// //       bg: "from-[#164e63] via-[#0e7490] to-[#083344]",
// //       glow: "rgba(6,182,212,0.35)",
// //       accent: "#22d3ee",
// //     },
// //     {
// //       bg: "from-[#312e81] via-[#4338ca] to-[#1e1b4b]",
// //       glow: "rgba(99,102,241,0.4)",
// //       accent: "#818cf8",
// //     },
// //     {
// //       bg: "from-[#14532d] via-[#15803d] to-[#052e16]",
// //       glow: "rgba(34,197,94,0.35)",
// //       accent: "#4ade80",
// //     },
// //     {
// //       bg: "from-[#713f12] via-[#a16207] to-[#422006]",
// //       glow: "rgba(234,179,8,0.35)",
// //       accent: "#facc15",
// //     },
// //   ];

// //   if (!careers.length) return null;

// //   return (
// //     <section className="relative w-full overflow-hidden bg-[#07111f] py-16 md:py-20">
// //       {/* Background decoration */}
// //       <div className="pointer-events-none absolute inset-0 overflow-hidden">
// //         <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
// //         <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />

// //         <div
// //           className="absolute inset-0 opacity-[0.035]"
// //           style={{
// //             backgroundImage:
// //               "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
// //             backgroundSize: "40px 40px",
// //           }}
// //         />
// //       </div>

// //       {/* Heading */}
// //       <div className="relative z-10 mx-auto mb-10 max-w-4xl px-5 text-center">
// //         <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur-md">
// //           <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,.8)]" />

// //           <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
// //             Student Success Stories
// //           </span>
// //         </div>

// //         <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
// //           Every student,{" "}
// //           <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
// //             a success story
// //           </span>{" "}
// //           to inspire you!
// //         </h2>

// //         <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
// //           Explore the career journeys of students who transformed their skills
// //           into real opportunities.
// //         </p>
// //       </div>

// //       {/* Cards */}
// //       <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 md:px-6">
// //         <div
// //           className="
// //             flex
// //             h-[520px]
// //             w-full
// //             gap-3
// //             overflow-hidden
// //             rounded-[28px]
// //             border
// //             border-white/10
// //             bg-black/20
// //             p-2
// //             shadow-[0_30px_100px_rgba(0,0,0,0.35)]
// //             backdrop-blur-sm
// //           "
// //         >
// //           {careers.map((item, index) => {
// //             const isActive = active === index;

// //             const theme = cardThemes[index % cardThemes.length];

// //             const activeImage =
// //               item?.imageTop || item?.image || item?.imageBottom || "";

// //             const inactiveImage =
// //               item?.imageBottom || item?.imageTop || item?.image || "";

// //             return (
// //               <motion.div
// //                 key={item?.title || index}
// //                 onMouseEnter={() => setActive(index)}
// //                 onMouseLeave={() => setActive(null)}
// //                 animate={{
// //                   flexGrow: isActive ? 3.2 : 1,
// //                 }}
// //                 transition={{
// //                   type: "spring",
// //                   stiffness: 180,
// //                   damping: 24,
// //                   mass: 0.8,
// //                 }}
// //                 className={`
// //                   group
// //                   relative
// //                   min-w-0
// //                   overflow-hidden
// //                   rounded-[22px]
// //                   border
// //                   border-white/10
// //                   bg-gradient-to-br
// //                   ${theme.bg}
// //                   cursor-default
// //                   shadow-lg
// //                 `}
// //                 style={{
// //                   boxShadow: isActive
// //                     ? `0 20px 55px ${theme.glow}`
// //                     : "0 10px 30px rgba(0,0,0,0.18)",
// //                 }}
// //               >
// //                 {/* -------------------------------- */}
// //                 {/* INACTIVE CARD */}
// //                 {/* -------------------------------- */}

// //                 {!isActive && (
// //                   <div className="relative flex h-full w-full flex-col">
// //                     {/* Number */}
// //                     <div className="absolute left-4 top-4 z-20">
// //                       <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-xs font-bold text-white/80 backdrop-blur-md">
// //                         {String(index + 1).padStart(2, "0")}
// //                       </div>
// //                     </div>

// //                     {/* Image */}
// //                     <div className="relative flex-1 overflow-hidden">
// //                       {inactiveImage ? (
// //                         <Image
// //                           src={inactiveImage}
// //                           alt={item?.title || "Career"}
// //                           fill
// //                           sizes="220px"
// //                           className="
// //                             object-contain
// //                             object-bottom
// //                             px-2
// //                             pt-12
// //                             transition-transform
// //                             duration-700
// //                             ease-out
// //                             group-hover:scale-[1.03]
// //                           "
// //                         />
// //                       ) : (
// //                         <div className="flex h-full items-center justify-center text-white/30">
// //                           No Image
// //                         </div>
// //                       )}

// //                       {/* Image fade */}
// //                       <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
// //                     </div>

// //                     {/* Bottom title */}
// //                     <div className="relative z-10 p-5">
// //                       <div
// //                         className="mb-3 h-1 w-8 rounded-full"
// //                         style={{
// //                           backgroundColor: theme.accent,
// //                         }}
// //                       />

// //                       <h3 className="line-clamp-2 text-lg font-bold leading-tight text-white">
// //                         {item?.title || item?.role || "Career Success"}
// //                       </h3>
// //                     </div>
// //                   </div>
// //                 )}

// //                 {/* -------------------------------- */}
// //                 {/* ACTIVE CARD */}
// //                 {/* -------------------------------- */}

// //                 {isActive && (
// //                   <motion.div
// //                     initial={{ opacity: 0 }}
// //                     animate={{ opacity: 1 }}
// //                     transition={{
// //                       duration: 0.35,
// //                       ease: "easeOut",
// //                     }}
// //                     className="relative flex h-full w-full flex-col"
// //                   >
// //                     {/* Top badges */}
// //                     <div className="absolute left-5 right-5 top-5 z-30 flex items-center justify-between">
// //                       <div className="rounded-full border border-white/15 bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/90 backdrop-blur-xl">
// //                         Success Story
// //                       </div>

// //                       <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-xs font-bold text-white backdrop-blur-md">
// //                         {String(index + 1).padStart(2, "0")}
// //                       </div>
// //                     </div>

// //                     {/* Main Image */}
// //                     <div className="relative min-h-0 flex-1 overflow-hidden">
// //                       {activeImage ? (
// //                         <Image
// //                           src={activeImage}
// //                           alt={item?.title || "Career"}
// //                           fill
// //                           sizes="(max-width: 768px) 100vw, 900px"
// //                           className="
// //                             object-contain
// //                             object-center
// //                             px-4
// //                             pt-10
// //                             transition-transform
// //                             duration-1000
// //                             ease-out
// //                             group-hover:scale-[1.015]
// //                           "
// //                           priority={index === 0}
// //                         />
// //                       ) : (
// //                         <div className="flex h-full items-center justify-center text-white/40">
// //                           No Image
// //                         </div>
// //                       )}

// //                       {/* Image overlay */}
// //                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

// //                       {/* Side glow */}
// //                       <div
// //                         className="absolute bottom-0 left-0 h-32 w-32 rounded-full blur-[80px]"
// //                         style={{
// //                           backgroundColor: theme.accent,
// //                           opacity: 0.18,
// //                         }}
// //                       />
// //                     </div>

// //                     {/* Active Content */}
// //                     <div className="relative z-20 -mt-24 px-7 pb-7">
// //                       <div
// //                         className="mb-3 h-1 w-12 rounded-full"
// //                         style={{
// //                           backgroundColor: theme.accent,
// //                           boxShadow: `0 0 15px ${theme.accent}`,
// //                         }}
// //                       />

// //                       <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
// //                         {item?.title || item?.role || "Career Success"}
// //                       </h3>

// //                       {item?.role && item.role !== item.title && (
// //                         <p className="mt-1 text-sm font-medium text-white/60">
// //                           {item.role}
// //                         </p>
// //                       )}

// //                       {item?.description && (
// //                         <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
// //                           {item.description}
// //                         </p>
// //                       )}
// //                     </div>
// //                   </motion.div>
// //                 )}
// //               </motion.div>
// //             );
// //           })}
// //         </div>

// //         {/* Bottom hint */}
// //         <div className="mt-5 flex justify-center">
// //           <div className="flex items-center gap-2 text-xs text-white/40">
// //             <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
// //             Hover over a story to explore
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";

// interface Career {
//   _id?: string;
//   title?: string;
//   role?: string;
//   description?: string;
//   imageTop?: string;
//   imageBottom?: string;
//   image?: string;
// }

// export default function HorizontalCareerCards({
//   serverCareers = [],
// }: {
//   serverCareers: Career[];
// }) {
//   const [activeIndex, setActiveIndex] = useState<number | null>(null);

//   const careers = serverCareers;

//   const cardThemes = [
//     {
//       bg: "linear-gradient(155deg, #233f9d 0%, #17357f 55%, #091b43 100%)",
//       glow: "rgba(65,105,255,0.32)",
//       accent: "#76a1ff",
//     },
//     {
//       bg: "linear-gradient(155deg, #c84a10 0%, #a4370c 55%, #581a08 100%)",
//       glow: "rgba(255,100,32,0.32)",
//       accent: "#ffad6b",
//     },
//     {
//       bg: "linear-gradient(155deg, #12869e 0%, #096b80 55%, #063b49 100%)",
//       glow: "rgba(12,190,220,0.30)",
//       accent: "#62e6ff",
//     },
//     {
//       bg: "linear-gradient(155deg, #4f43c6 0%, #3c31a0 55%, #201b61 100%)",
//       glow: "rgba(105,89,255,0.32)",
//       accent: "#a29aff",
//     },
//     {
//       bg: "linear-gradient(155deg, #14823f 0%, #0c6935 55%, #05351d 100%)",
//       glow: "rgba(40,205,105,0.30)",
//       accent: "#6cef9c",
//     },
//     {
//       bg: "linear-gradient(155deg, #873b92 0%, #642d73 55%, #321840 100%)",
//       glow: "rgba(191,77,230,0.30)",
//       accent: "#e19dff",
//     },
//   ];

//   if (!careers.length) return null;

//   return (
//     <section className="relative w-full overflow-hidden bg-[#06111f] py-16 md:py-20">
//       {/* =========================================================
//           BACKGROUND
//       ========================================================== */}

//       <div className="pointer-events-none absolute inset-0">
//         <div
//           className="absolute inset-0 opacity-[0.045]"
//           style={{
//             backgroundImage: `
//               linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
//               linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
//             `,
//             backgroundSize: "40px 40px",
//           }}
//         />

//         <div className="absolute left-1/2 top-[-260px] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[130px]" />

//         <div className="absolute bottom-[-220px] left-[8%] h-[400px] w-[400px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />

//         <div className="absolute right-[5%] top-[30%] h-[360px] w-[360px] rounded-full bg-purple-500/[0.045] blur-[120px]" />
//       </div>

//       {/* =========================================================
//           HEADING
//       ========================================================== */}

//       <div className="relative z-10 mx-auto mb-11 max-w-4xl px-5 text-center md:mb-13">
//         <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 backdrop-blur-md">
//           <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.8)]" />

//           <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
//             Student Success Stories
//           </span>
//         </div>

//         <h2 className="text-3xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
//           Every student,{" "}
//           <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
//             a success story
//           </span>{" "}
//           to inspire you!
//         </h2>

//         <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
//           Explore the career journeys of students who transformed their skills
//           into real opportunities.
//         </p>
//       </div>

//       {/* =========================================================
//           DESKTOP CARDS
//       ========================================================== */}

//       <div className="relative z-10 mx-auto hidden w-full max-w-[1450px] px-4 md:block lg:px-6">
//         <div
//           className="
//             flex
//             h-[540px]
//             w-full
//             gap-3
//             overflow-hidden
//             rounded-[30px]
//             border
//             border-white/10
//             bg-black/10
//             p-2
//             shadow-[0_30px_100px_rgba(0,0,0,0.35)]
//             backdrop-blur-sm
//           "
//           onMouseLeave={() => setActiveIndex(null)}
//         >
//           {careers.map((item, index) => {
//             const isActive = activeIndex === index;
//             const someoneElseIsActive =
//               activeIndex !== null && activeIndex !== index;

//             const theme = cardThemes[index % cardThemes.length];

//             const collapsedImage =
//               item?.image || item?.imageBottom || "";

//             const expandedImage =
//               item?.imageTop || item?.image || "";

//             const title = item?.title || item?.role || "Career Success";

//             return (
//               <motion.article
//                 key={item?._id || `${title}-${index}`}
//                 onMouseEnter={() => setActiveIndex(index)}
//                 initial={false}
//                 animate={{
//                   flexGrow: activeIndex === null ? 1 : isActive ? 2.45 : 0.92,
//                 }}
//                 transition={{
//                   flexGrow: {
//                     type: "spring",
//                     stiffness: 125,
//                     damping: 24,
//                     mass: 1,
//                     duration: 1,
//                   },
//                 }}
//                 className="
//                   relative
//                   min-w-0
//                   overflow-hidden
//                   rounded-[24px]
//                   border
//                   border-white/10
//                   cursor-default
//                 "
//                 style={{
//                   flexBasis: 0,
//                   background: theme.bg,
//                   boxShadow: isActive
//                     ? `0 28px 75px ${theme.glow}`
//                     : "0 12px 32px rgba(0,0,0,0.16)",
//                 }}
//               >
//                 {/* =====================================================
//                     CARD IMAGE LAYERS
//                     BOTH IMAGES STAY MOUNTED.
//                     ONLY OPACITY/TRANSFORM CHANGES.
//                 ====================================================== */}

//                 <div className="absolute inset-0 overflow-hidden">
//                   {/* COLLAPSED / TOP IMAGE */}

//                   <motion.div
//                     className="absolute inset-0"
//                     initial={false}
//                     animate={{
//                       opacity: isActive ? 0 : 1,
//                       scale: isActive ? 1.02 : 1,
//                     }}
//                     transition={{
//                       opacity: {
//                         duration: 0.55,
//                         ease: [0.22, 1, 0.36, 1],
//                       },
//                       scale: {
//                         duration: 0.9,
//                         ease: [0.22, 1, 0.36, 1],
//                       },
//                     }}
//                   >
//                     {collapsedImage ? (
//                       <Image
//                         src={collapsedImage}
//                         alt={title}
//                         fill
//                         sizes="(max-width: 1200px) 22vw, 280px"
//                         className="
//                           object-contain
//                           object-center
//                           px-2
//                           pt-8
//                         "
//                       />
//                     ) : null}
//                   </motion.div>

//                   {/* EXPANDED / BOTTOM IMAGE */}

//                   <motion.div
//                     className="absolute inset-0"
//                     initial={false}
//                     animate={{
//                       opacity: isActive ? 1 : 0,
//                       scale: isActive ? 1 : 1.045,
//                     }}
//                     transition={{
//                       opacity: {
//                         duration: 0.85,
//                         delay: isActive ? 0.08 : 0,
//                         ease: [0.22, 1, 0.36, 1],
//                       },
//                       scale: {
//                         duration: 1.05,
//                         ease: [0.22, 1, 0.36, 1],
//                       },
//                     }}
//                   >
//                     {expandedImage ? (
//                       <Image
//                         src={expandedImage}
//                         alt={title}
//                         fill
//                         sizes="(max-width: 1200px) 55vw, 850px"
//                         className="
//                           object-contain
//                           object-center
//                           px-3
//                           pt-8
//                         "
//                       />
//                     ) : null}
//                   </motion.div>

//                   {/* Image overlay */}

//                   <motion.div
//                     className="absolute inset-0"
//                     initial={false}
//                     animate={{
//                       opacity: isActive ? 0.28 : 0.82,
//                     }}
//                     transition={{
//                       duration: 0.7,
//                       ease: "easeOut",
//                     }}
//                     style={{
//                       background:
//                         "linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.08) 55%, rgba(0,0,0,0.08))",
//                     }}
//                   />
//                 </div>

//                 {/* =====================================================
//                     NUMBER
//                 ====================================================== */}

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     scale: isActive ? 0.92 : 1,
//                     opacity: isActive ? 0.7 : 1,
//                   }}
//                   transition={{
//                     duration: 0.4,
//                   }}
//                   className="absolute left-4 top-4 z-30"
//                 >
//                   <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/15 text-xs font-bold text-white/80 backdrop-blur-md">
//                     {String(index + 1).padStart(2, "0")}
//                   </div>
//                 </motion.div>

//                 {/* =====================================================
//                     SUCCESS BADGE
//                 ====================================================== */}

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                     x: isActive ? 0 : -12,
//                   }}
//                   transition={{
//                     duration: 0.45,
//                     delay: isActive ? 0.18 : 0,
//                     ease: "easeOut",
//                   }}
//                   className="absolute left-5 top-5 z-30"
//                 >
//                   <div className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-white/85 backdrop-blur-xl">
//                     Success Story
//                   </div>
//                 </motion.div>

//                 {/* =====================================================
//                     COLLAPSED TITLE
//                     SHOWS AGAIN WHEN CARD SHRINKS
//                 ====================================================== */}

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     opacity: isActive ? 0 : 1,
//                     y: isActive ? 18 : 0,
//                   }}
//                   transition={{
//                     opacity: {
//                       duration: 0.45,
//                       ease: "easeOut",
//                     },
//                     y: {
//                       duration: 0.55,
//                       ease: [0.22, 1, 0.36, 1],
//                     },
//                   }}
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-x-0
//                     bottom-0
//                     z-30
//                     p-5
//                     lg:p-6
//                   "
//                 >
//                   <div
//                     className="mb-3 h-1 w-9 rounded-full"
//                     style={{
//                       background: theme.accent,
//                       boxShadow: `0 0 14px ${theme.accent}`,
//                     }}
//                   />

//                   <h3 className="line-clamp-2 text-lg font-bold leading-tight tracking-tight text-white lg:text-xl">
//                     {title}
//                   </h3>

//                   {item?.role && item.role !== item.title && (
//                     <p className="mt-1 text-xs font-medium text-white/55 lg:text-sm">
//                       {item.role}
//                     </p>
//                   )}
//                 </motion.div>

//                 {/* =====================================================
//                     EXPANDED STATE
//                     NO TITLE / DESCRIPTION
//                 ====================================================== */}

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                     y: isActive ? 0 : 20,
//                   }}
//                   transition={{
//                     opacity: {
//                       duration: 0.55,
//                       delay: isActive ? 0.2 : 0,
//                     },
//                     y: {
//                       duration: 0.6,
//                       delay: isActive ? 0.14 : 0,
//                       ease: [0.22, 1, 0.36, 1],
//                     },
//                   }}
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-x-0
//                     bottom-0
//                     z-30
//                     p-6
//                   "
//                 >
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <div
//                         className="h-1 w-10 rounded-full"
//                         style={{
//                           background: theme.accent,
//                           boxShadow: `0 0 16px ${theme.accent}`,
//                         }}
//                       />

//                       <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
//                         Career Journey
//                       </p>
//                     </div>

//                     <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/15 text-white/70 backdrop-blur-md">
//                       <svg
//                         width="16"
//                         height="16"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.8"
//                       >
//                         <path d="M5 12h14" />
//                         <path d="m13 6 6 6-6 6" />
//                       </svg>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {/* =====================================================
//                     ACTIVE BORDER / LIGHT
//                 ====================================================== */}

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                   }}
//                   transition={{
//                     duration: 0.7,
//                   }}
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-0
//                     z-40
//                     rounded-[24px]
//                     border
//                     border-white/20
//                   "
//                 />

//                 <motion.div
//                   initial={false}
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                   }}
//                   transition={{
//                     duration: 0.8,
//                   }}
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-0
//                     z-20
//                     bg-gradient-to-br
//                     from-white/[0.10]
//                     via-transparent
//                     to-transparent
//                   "
//                 />
//               </motion.article>
//             );
//           })}
//         </div>

//         {/* =========================================================
//             FOOTER HINT
//         ========================================================== */}

//         <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/35">
//           <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.7)]" />
//           Hover over a story to explore
//         </div>
//       </div>

//       {/* =========================================================
//           MOBILE
//       ========================================================== */}

//       <div className="relative z-10 mt-10 flex gap-4 overflow-x-auto px-5 pb-4 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//         {careers.map((item, index) => {
//           const theme = cardThemes[index % cardThemes.length];

//           const title = item?.title || item?.role || "Career Success";

//           const image = item?.imageBottom || item?.imageTop || "";

//           return (
//             <article
//               key={item?._id || `${title}-mobile-${index}`}
//               className="relative h-[450px] min-w-[82vw] overflow-hidden rounded-[26px] border border-white/10 shadow-2xl"
//               style={{
//                 background: theme.bg,
//               }}
//             >
//               <div className="absolute inset-0">
//                 {image ? (
//                   <Image
//                     src={image}
//                     alt={title}
//                     fill
//                     sizes="82vw"
//                     className="object-contain object-center px-2 pt-6"
//                   />
//                 ) : null}

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
//               </div>

//               <div className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/15 text-xs font-bold text-white/80 backdrop-blur-md">
//                 {String(index + 1).padStart(2, "0")}
//               </div>

//               <div className="absolute inset-x-0 bottom-0 z-20 p-6">
//                 <div
//                   className="mb-4 h-1 w-10 rounded-full"
//                   style={{
//                     background: theme.accent,
//                   }}
//                 />

//                 <h3 className="text-xl font-bold text-white">{title}</h3>

//                 {item?.role && item.role !== item.title && (
//                   <p className="mt-1 text-sm text-white/60">{item.role}</p>
//                 )}

//                 {item?.description && (
//                   <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/60">
//                     {item.description}
//                   </p>
//                 )}
//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Career {
  _id?: string;
  title?: string;
  role?: string;
  description?: string;
  imageTop?: string;
  imageBottom?: string;
  image?: string;
}

export default function HorizontalCareerCards({
  serverCareers = [],
}: {
  serverCareers: Career[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const careers = serverCareers;

  const cardThemes = [
    {
      bg: "linear-gradient(155deg, #233f9d 0%, #17357f 55%, #091b43 100%)",
      glow: "rgba(65,105,255,0.32)",
      accent: "#76a1ff",
    },
    {
      bg: "linear-gradient(155deg, #c84a10 0%, #a4370c 55%, #581a08 100%)",
      glow: "rgba(255,100,32,0.32)",
      accent: "#ffad6b",
    },
    {
      bg: "linear-gradient(155deg, #12869e 0%, #096b80 55%, #063b49 100%)",
      glow: "rgba(12,190,220,0.30)",
      accent: "#62e6ff",
    },
    {
      bg: "linear-gradient(155deg, #4f43c6 0%, #3c31a0 55%, #201b61 100%)",
      glow: "rgba(105,89,255,0.32)",
      accent: "#a29aff",
    },
    {
      bg: "linear-gradient(155deg, #14823f 0%, #0c6935 55%, #05351d 100%)",
      glow: "rgba(40,205,105,0.30)",
      accent: "#6cef9c",
    },
    {
      bg: "linear-gradient(155deg, #873b92 0%, #642d73 55%, #321840 100%)",
      glow: "rgba(191,77,230,0.30)",
      accent: "#e19dff",
    },
  ];

  if (!careers.length) return null;

  const handleMobileClick = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#06111f] py-16 md:py-20">
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute left-1/2 top-[-260px] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[130px]" />

        <div className="absolute bottom-[-220px] left-[8%] h-[400px] w-[400px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />

        <div className="absolute right-[5%] top-[30%] h-[360px] w-[360px] rounded-full bg-purple-500/[0.045] blur-[120px]" />
      </div>

      {/* =========================================================
          HEADING
      ========================================================== */}

      <div className="relative z-10 mx-auto mb-11 max-w-4xl px-5 text-center md:mb-13">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.8)]" />

          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Student Success Stories
          </span>
        </div>

        <h2 className="text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl md:text-5xl">
          Every student,{" "}
          <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
            a success story
          </span>{" "}
          to inspire you!
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Explore the career journeys of students who transformed their skills
          into real opportunities.
        </p>
      </div>

      {/* =========================================================
          DESKTOP
      ========================================================== */}

      <div className="relative z-10 mx-auto hidden w-full max-w-[1450px] px-4 md:block lg:px-6">
        <div
          className="
            flex
            h-[540px]
            w-full
            gap-3
            overflow-hidden
            rounded-[30px]
            border
            border-white/10
            bg-black/10
            p-2
            shadow-[0_30px_100px_rgba(0,0,0,0.35)]
            backdrop-blur-sm
          "
          onMouseLeave={() => setActiveIndex(null)}
        >
          {careers.map((item, index) => {
            const isActive = activeIndex === index;

            const theme = cardThemes[index % cardThemes.length];

            const collapsedImage =
              item?.image || item?.imageBottom || "";

            const expandedImage =
               item?.imageTop || item?.image || "";

            const title = item?.title || item?.role || "Career Success";

            return (
              <motion.article
                key={item?._id || `${title}-${index}`}
                onMouseEnter={() => setActiveIndex(index)}
                initial={false}
                animate={{
                  flexGrow: activeIndex === null ? 1 : isActive ? 2.45 : 0.92,
                }}
                transition={{
                  flexGrow: {
                    type: "spring",
                    stiffness: 125,
                    damping: 24,
                    mass: 1,
                  },
                }}
                className="
                  relative
                  min-w-0
                  overflow-hidden
                  rounded-[24px]
                  border
                  border-white/10
                  cursor-default
                "
                style={{
                  flexBasis: 0,
                  background: theme.bg,
                  boxShadow: isActive
                    ? `0 28px 75px ${theme.glow}`
                    : "0 12px 32px rgba(0,0,0,0.16)",
                }}
              >
                {/* =====================================================
                    IMAGE LAYERS
                ====================================================== */}

                <div className="absolute inset-0 overflow-hidden">
                  {/* Collapsed image */}
                  <motion.div
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: isActive ? 0 : 1,
                      scale: isActive ? 1.02 : 1,
                    }}
                    transition={{
                      opacity: {
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      scale: {
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                  >
                    {collapsedImage ? (
                      <Image
                        src={collapsedImage}
                        alt={title}
                        fill
                        sizes="(max-width: 1200px) 22vw, 280px"
                        className="object-contain object-center px-2 pt-8"
                      />
                    ) : null}
                  </motion.div>

                  {/* Expanded image */}
                  <motion.div
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.045,
                    }}
                    transition={{
                      opacity: {
                        duration: 0.85,
                        delay: isActive ? 0.08 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      scale: {
                        duration: 1.05,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                  >
                    {expandedImage ? (
                      <Image
                        src={expandedImage}
                        alt={title}
                        fill
                        sizes="(max-width: 1200px) 55vw, 850px"
                        className="object-contain object-center px-3 pt-8"
                      />
                    ) : null}
                  </motion.div>

                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: isActive ? 0.28 : 0.82,
                    }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                    }}
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.08) 55%, rgba(0,0,0,0.08))",
                    }}
                  />
                </div>

                {/* Number */}
                <motion.div
                  initial={false}
                  animate={{
                    scale: isActive ? 0.92 : 1,
                    opacity: isActive ? 0.7 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-4 top-4 z-30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/15 text-xs font-bold text-white/80 backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </motion.div>

                {/* Success badge */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : -12,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: isActive ? 0.18 : 0,
                    ease: "easeOut",
                  }}
                  className="absolute left-5 top-5 z-30"
                >
                  <div className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-white/85 backdrop-blur-xl">
                    Success Story
                  </div>
                </motion.div>

                {/* Collapsed title */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 0 : 1,
                    y: isActive ? 18 : 0,
                  }}
                  transition={{
                    opacity: {
                      duration: 0.45,
                    },
                    y: {
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 p-5 lg:p-6"
                >
                  <div
                    className="mb-3 h-1 w-9 rounded-full"
                    style={{
                      background: theme.accent,
                      boxShadow: `0 0 14px ${theme.accent}`,
                    }}
                  />

                  <h3 className="line-clamp-2 text-lg font-bold leading-tight tracking-tight text-white lg:text-xl">
                    {title}
                  </h3>

                  {item?.role && item.role !== item.title && (
                    <p className="mt-1 text-xs font-medium text-white/55 lg:text-sm">
                      {item.role}
                    </p>
                  )}
                </motion.div>

                {/* Expanded indicator */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 20,
                  }}
                  transition={{
                    opacity: {
                      duration: 0.55,
                      delay: isActive ? 0.2 : 0,
                    },
                    y: {
                      duration: 0.6,
                      delay: isActive ? 0.14 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 p-6"
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <div
                        className="h-1 w-10 rounded-full"
                        style={{
                          background: theme.accent,
                          boxShadow: `0 0 16px ${theme.accent}`,
                        }}
                      />

                      <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                        Career Journey
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/15 text-white/70 backdrop-blur-md">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Active border */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.7 }}
                  className="pointer-events-none absolute inset-0 z-40 rounded-[24px] border border-white/20"
                />

                {/* Active light */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.8 }}
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-white/[0.10] via-transparent to-transparent"
                />
              </motion.article>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/35">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.7)]" />
          Hover over a story to explore
        </div>
      </div>

      {/* =========================================================
          MOBILE
      ========================================================== */}

      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[680px] flex-col gap-3 px-4 md:hidden">
        {careers.map((item, index) => {
          const isActive = activeIndex === index;

          const theme = cardThemes[index % cardThemes.length];

          const title = item?.title || item?.role || "Career Success";

          const collapsedImage =
           item?.image || item?.imageBottom || "";

          const expandedImage =
             item?.imageTop || item?.image || "";

          return (
            <motion.article
              key={item?._id || `${title}-mobile-${index}`}
              onClick={() => handleMobileClick(index)}
              initial={false}
              animate={{
                height: isActive ? 390 : 108,
              }}
              transition={{
                height: {
                  type: "spring",
                  stiffness: 140,
                  damping: 24,
                  mass: 0.9,
                },
              }}
              className="
                relative
                w-full
                cursor-pointer
                overflow-hidden
                rounded-[22px]
                border
                border-white/10
                shadow-[0_15px_45px_rgba(0,0,0,0.25)]
              "
              style={{
                background: theme.bg,
                boxShadow: isActive
                  ? `0 20px 55px ${theme.glow}`
                  : "0 10px 30px rgba(0,0,0,0.18)",
              }}
            >
              {/* =================================================
                  MOBILE IMAGE LAYERS
              ================================================== */}

              <div className="absolute inset-0 overflow-hidden">
                {/* Collapsed image */}
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: isActive ? 0 : 1,
                    scale: isActive ? 1.03 : 1,
                  }}
                  transition={{
                    opacity: {
                      duration: 0.45,
                    },
                    scale: {
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  {collapsedImage && (
                    <Image
                      src={collapsedImage}
                      alt={title}
                      fill
                      sizes="100vw"
                      className="
                        object-contain
                        object-center
                        px-3
                        py-2
                      "
                    />
                  )}
                </motion.div>

                {/* Expanded image */}
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 1.04,
                  }}
                  transition={{
                    opacity: {
                      duration: 0.7,
                      delay: isActive ? 0.06 : 0,
                    },
                    scale: {
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  {expandedImage && (
                    <Image
                      src={expandedImage}
                      alt={title}
                      fill
                      sizes="100vw"
                      className="
                        object-contain
                        object-center
                        px-3
                        pt-4
                      "
                    />
                  )}
                </motion.div>

                {/* Mobile overlay */}
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: isActive ? 0.25 : 0.78,
                  }}
                  transition={{
                    duration: 0.55,
                  }}
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.86), rgba(0,0,0,0.06) 65%, rgba(0,0,0,0.08))",
                  }}
                />
              </div>

              {/* Mobile number */}
              <div className="absolute left-4 top-4 z-30">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/15 text-xs font-bold text-white/80 backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Mobile success badge */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  x: isActive ? 0 : -10,
                }}
                transition={{
                  duration: 0.35,
                  delay: isActive ? 0.12 : 0,
                }}
                className="absolute right-4 top-4 z-30"
              >
                <div className="rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/80 backdrop-blur-md">
                  Success Story
                </div>
              </motion.div>

              {/* =================================================
                  MOBILE TITLE
                  Visible collapsed
                  Hidden expanded
              ================================================== */}

              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 0 : 1,
                  y: isActive ? 12 : 0,
                }}
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
                className="
                  pointer-events-none
                  absolute
                  inset-x-0
                  bottom-0
                  z-30
                  px-5
                  py-4
                "
              >
                <div
                  className="mb-2 h-1 w-8 rounded-full"
                  style={{
                    background: theme.accent,
                    boxShadow: `0 0 10px ${theme.accent}`,
                  }}
                />

                <h3 className="line-clamp-1 text-base font-bold text-white">
                  {title}
                </h3>

                {item?.role && item.role !== item.title && (
                  <p className="mt-1 truncate text-xs text-white/55">
                    {item.role}
                  </p>
                )}
              </motion.div>

              {/* =================================================
                  MOBILE EXPANDED INDICATOR
                  No title/description
              ================================================== */}

              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  y: isActive ? 0 : 12,
                }}
                transition={{
                  duration: 0.45,
                  delay: isActive ? 0.15 : 0,
                }}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-5 pb-5"
              >
                <div
                  className="h-1 w-9 rounded-full"
                  style={{
                    background: theme.accent,
                    boxShadow: `0 0 12px ${theme.accent}`,
                  }}
                />

                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
                  Tap to collapse
                </p>
              </motion.div>

              {/* Active border */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="pointer-events-none absolute inset-0 z-40 rounded-[22px] border border-white/20"
              />
            </motion.article>
          );
        })}

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/30">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
          Tap a story to explore
        </div>
      </div>
    </section>
  );
}