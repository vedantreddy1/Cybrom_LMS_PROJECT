// // "use client"

// // import React, { useEffect, useMemo, useState } from "react"
// // import {
// //   motion,
// //   useAnimation,
// //   useMotionValue,
// // } from "motion/react"
// // import Image from "next/image"

// // const IMGS = [
// //   "/images/home_ring/Certification_distribution.webp",
// //   "/images/home_ring/Cricket_tournament.webp",
// //   "/images/home_ring/Diwali_Celebrations.webp",
// //   "/images/home_ring/Holi_Celebration.webp",
// //   "/images/home_ring/Culture_Day.webp",
// //   "/images/home_ring/Hackathon.webp",
// //   "/images/home_ring/picnic.webp",
// //   "/images/home_ring/Independence_Dayjpg.webp",
// // ]

// // interface RollingGalleryProps {
// //   autoplay?: boolean
// //   pauseOnHover?: boolean
// //   images?: string[]
// // }

// // export default function RollingGallery({
// //   autoplay = true,
// //   pauseOnHover = true,
// //   images = [],
// // }: RollingGalleryProps) {
// //   const galleryImages = images.length ? images : IMGS

// //   const [mounted, setMounted] = useState(false)
// //   const [isMobile, setIsMobile] = useState(false)

// //   useEffect(() => {
// //     setMounted(true)
// //     const resize = () => setIsMobile(window.innerWidth <= 640)
// //     resize()
// //     window.addEventListener("resize", resize)
// //     return () => window.removeEventListener("resize", resize)
// //   }, [])

// //   /* 🔥 PERFECT GEOMETRY — NO GAPS */
// //   const { displayImages, faceWidth, radius, cylinderWidth, spinDuration } =
// //     useMemo(() => {
// //       const mobile = isMobile
// //       const imgs = mobile ? galleryImages.slice(0, 6) : galleryImages

// //    const IMAGE_WIDTH = mobile ? 125 : 205;
// //    const IMAGE_HEIGHT = mobile ? 105 : 150;

// //    const BORDER = 8;
// //   //  const FACE_WIDTH = IMAGE_WIDTH + BORDER;
// //       const FACE_WIDTH = IMAGE_WIDTH + BORDER
// //       const count = imgs.length
// //       const circumference = FACE_WIDTH * count

// //       return {
// //         displayImages: imgs,
// //         faceWidth: FACE_WIDTH,
// //         radius: circumference / (2 * Math.PI),
// //         cylinderWidth: circumference,
// //         spinDuration: mobile ? 36 : 22,
// //       }
// //     }, [galleryImages, isMobile])

// //   const rotation = useMotionValue(0)
// //   const controls = useAnimation()

// //   const startSpin = (angle: number) => {
// //     controls.start({
// //       rotateY: [angle, angle - 360],
// //       transition: {
// //         duration: spinDuration,
// //         ease: "linear",
// //         repeat: Infinity,
// //       },
// //     })
// //   }

// //   useEffect(() => {
// //     if (!mounted) return
// //     autoplay ? startSpin(rotation.get()) : controls.stop()
// //   }, [autoplay, mounted])

// //   if (!mounted) return null

// //   return (
// //     <div className="relative w-full overflow-hidden">
// //       <div className="flex items-center justify-center [perspective:1600px]">
// //         <motion.div
// //           animate={controls}
// //           onMouseEnter={() => autoplay && pauseOnHover && controls.stop()}
// //           onMouseLeave={() =>
// //             autoplay && pauseOnHover && startSpin(rotation.get())
// //           }
// //           style={{
// //             rotateY: rotation,
// //             width: cylinderWidth,
// //             transformStyle: "preserve-3d",
// //             willChange: "transform",
// //           }}
// //           className="relative flex h-[200px] items-center justify-center"
// //         >
// //           {displayImages.map((url, i) => (
// //             <motion.div
// //               key={url + i}
// //               className="absolute flex items-center justify-center"
// //               style={{
// //                 width: faceWidth,
// //                 transform: `
// //         rotateY(${(360 / displayImages.length) * i}deg)
// //         translateZ(${radius}px)
// //       `,
// //               }}
// //             >
// //               <div
// //                 className="
// //         group relative overflow-hidden rounded-2xl
// //         border border-white/30
// //         bg-white/10
// //         p-[3px]
// //         shadow-[0_15px_40px_rgba(0,0,0,0.35)]
// //         backdrop-blur-sm
// //       "
// //               >
// //                 {/* Image */}
// //                 <div className="relative overflow-hidden rounded-[13px]">
// //                   <Image
// //                     src={url}
// //                     alt="Cybrom campus life"
// //                     width={IMAGE_WIDTH}
// //                     height={IMAGE_HEIGHT}
// //                     //           className="
// //                     //   h-[150px] w-[220px]
// //                     //   object-cover
// //                     //   transition-transform duration-700
// //                     //   group-hover:scale-110
// //                     //   sm:h-[165px] sm:w-[230px]
// //                     // "
// //                     className="h-full w-full object-cover"
// //                   />

// //                   {/* Image gradient */}
// //                   <div
// //                     className="
// //             pointer-events-none absolute inset-0
// //             bg-gradient-to-t
// //             from-black/40
// //             via-transparent
// //             to-white/10
// //           "
// //                   />

// //                   {/* Shine */}
// //                   <div
// //                     className="
// //             pointer-events-none absolute inset-0
// //             -translate-x-full
// //             bg-gradient-to-r
// //             from-transparent via-white/20 to-transparent
// //             transition-transform duration-700
// //             group-hover:translate-x-full
// //           "
// //                   />
// //                 </div>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </div>
// //     </div>
// //   );
// // }
// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { motion, useAnimation } from "motion/react";
// import Image from "next/image";

// const IMGS = [
//   "/images/home_ring/Certification_distribution.webp",
//   "/images/home_ring/Cricket_tournament.webp",
//   "/images/home_ring/Diwali_Celebrations.webp",
//   "/images/home_ring/Holi_Celebration.webp",
//   "/images/home_ring/Culture_Day.webp",
//   "/images/home_ring/Hackathon.webp",
//   "/images/home_ring/picnic.webp",
//   "/images/home_ring/Independence_Dayjpg.webp",
// ];

// interface RollingGalleryProps {
//   autoplay?: boolean;
//   pauseOnHover?: boolean;
//   images?: string[];
// }

// export default function RollingGallery({
//   autoplay = true,
//   pauseOnHover = true,
//   images = [],
// }: RollingGalleryProps) {
//   const galleryImages = images.length ? images : IMGS;

//   const [mounted, setMounted] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     setMounted(true);

//     const resize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     resize();

//     window.addEventListener("resize", resize);

//     return () => {
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   const {
//     displayImages,
//     imageWidth,
//     imageHeight,
//     faceWidth,
//     radius,
//     cylinderWidth,
//     spinDuration,
//   } = useMemo(() => {
//     const mobile = isMobile;

//     const imgs = mobile ? galleryImages.slice(0, 6) : galleryImages;

//     const IMAGE_WIDTH = mobile ? 125 : 205;
//     const IMAGE_HEIGHT = mobile ? 105 : 150;

//     const BORDER = 8;
//     const FACE_WIDTH = IMAGE_WIDTH + BORDER;

//     const count = imgs.length;

//     const circumference = FACE_WIDTH * count;

//     return {
//       displayImages: imgs,
//       imageWidth: IMAGE_WIDTH,
//       imageHeight: IMAGE_HEIGHT,
//       faceWidth: FACE_WIDTH,
//       radius: circumference / (2 * Math.PI),
//       cylinderWidth: circumference,
//       spinDuration: mobile ? 36 : 22,
//     };
//   }, [galleryImages, isMobile]);

//   const controls = useAnimation();

//   const startSpin = (angle = 0) => {
//     controls.start({
//       rotateY: [angle, angle - 360],

//       transition: {
//         duration: spinDuration,
//         ease: "linear",
//         repeat: Infinity,
//       },
//     });
//   };

//   useEffect(() => {
//     if (!mounted) return;

//     if (autoplay) {
//       startSpin(0);
//     } else {
//       controls.stop();
//     }
//   }, [autoplay, mounted, spinDuration]);

//   if (!mounted) return null;

//   return (
//     <div
//       className="
//         relative flex
//         h-[210px]
//         w-full
//         items-center
//         justify-center
//         overflow-visible
//         [perspective:1200px]
//         sm:h-[240px]
//         lg:h-[270px]
//       "
//     >
//       {/* Bottom ambient glow */}
//       <div
//         className="
//           pointer-events-none
//           absolute
//           bottom-0
//           left-1/2
//           h-16
//           w-[65%]
//           -translate-x-1/2
//           rounded-full
//           bg-cyan-300/30
//           blur-3xl
//         "
//       />

//       {/* Main 3D cylinder */}
//       <motion.div
//         animate={controls}
//         onMouseEnter={() => {
//           if (autoplay && pauseOnHover) {
//             controls.stop();
//           }
//         }}
//         onMouseLeave={() => {
//           if (autoplay && pauseOnHover) {
//             startSpin();
//           }
//         }}
//         style={{
//           width: cylinderWidth,
//           transformStyle: "preserve-3d",
//           willChange: "transform",
//         }}
//         className="
//           relative
//           flex
//           h-[200px]
//           items-center
//           justify-center
//           [transform-style:preserve-3d]
//         "
//       >
//         {displayImages.map((url, i) => (
//           <motion.div
//             key={`${url}-${i}`}
//             className="
//               absolute
//               flex
//               items-center
//               justify-center
//             "
//             style={{
//               width: faceWidth,

//               transform: `
//                 rotateY(${(360 / displayImages.length) * i}deg)
//                 translateZ(${radius}px)
//               `,

//               transformStyle: "preserve-3d",
//             }}
//           >
//             {/* Image Card */}
//             <div
//               className="
//                 group
//                 relative
//                 overflow-hidden
//                 rounded-2xl
//                 border
//                 border-white/30
//                 bg-white/10
//                 p-[4px]
//                 shadow-[0_15px_45px_rgba(0,0,0,0.35)]
//                 backdrop-blur-sm
//                 transition-all
//                 duration-500
//                 hover:border-white/50
//               "
//             >
//               {/* Image */}
//               <div
//                 className="
//                   relative
//                   overflow-hidden
//                   rounded-[13px]
//                 "
//                 style={{
//                   width: imageWidth,
//                   height: imageHeight,
//                 }}
//               >
//                 <Image
//                   src={url}
//                   alt="Cybrom campus life"
//                   fill
//                   sizes={`${imageWidth}px`}
//                   className="
//                     object-cover
//                     transition-transform
//                     duration-700
//                     ease-out
//                     group-hover:scale-110
//                   "
//                 />

//                 {/* Dark gradient */}
//                 <div
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-0
//                     bg-gradient-to-t
//                     from-black/50
//                     via-black/5
//                     to-white/10
//                   "
//                 />

//                 {/* Shine effect */}
//                 <div
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-0
//                     -translate-x-[120%]
//                     skew-x-[-15deg]
//                     bg-gradient-to-r
//                     from-transparent
//                     via-white/30
//                     to-transparent
//                     transition-transform
//                     duration-700
//                     group-hover:translate-x-[120%]
//                   "
//                 />

//                 {/* Small glow */}
//                 <div
//                   className="
//                     pointer-events-none
//                     absolute
//                     inset-0
//                     rounded-[13px]
//                     ring-1
//                     ring-inset
//                     ring-white/10
//                   "
//                 />
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { motion, useAnimation } from "motion/react";
// import Image from "next/image";

// const IMGS = [
//   "/images/home_ring/Certification_distribution.webp",
//   "/images/home_ring/Cricket_tournament.webp",
//   "/images/home_ring/Diwali_Celebrations.webp",
//   "/images/home_ring/Holi_Celebration.webp",
//   "/images/home_ring/Culture_Day.webp",
//   "/images/home_ring/Hackathon.webp",
//   "/images/home_ring/picnic.webp",
//   "/images/home_ring/Independence_Dayjpg.webp",
// ];

// interface RollingGalleryProps {
//   autoplay?: boolean;
//   pauseOnHover?: boolean;
//   images?: string[];
// }

// export default function RollingGallery({
//   autoplay = true,
//   pauseOnHover = true,
//   images = [],
// }: RollingGalleryProps) {
//   const galleryImages = images.length ? images : IMGS;

//   const [mounted, setMounted] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     setMounted(true);

//     const resize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     resize();

//     window.addEventListener("resize", resize);

//     return () => {
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   const {
//     displayImages,
//     imageWidth,
//     imageHeight,
//     faceWidth,
//     radius,
//     spinDuration,
//   } = useMemo(() => {
//     const mobile = isMobile;

//     const imgs = mobile ? galleryImages.slice(0, 6) : galleryImages;

//     /*
//      * Smaller cards = better fit inside the WobbleCard.
//      */
//     const IMAGE_WIDTH = mobile ? 105 : 165;
//     const IMAGE_HEIGHT = mobile ? 85 : 125;

//     const BORDER = 8;
//     const FACE_WIDTH = IMAGE_WIDTH + BORDER;

//     const count = imgs.length;

//     /*
//      * IMPORTANT:
//      * Keep the radius independent from the DOM width.
//      */
//     const calculatedRadius = (FACE_WIDTH * count) / (2 * Math.PI);

//     /*
//      * Slightly compress the radius so the carousel
//      * stays comfortably inside the card.
//      */
//     const RADIUS = mobile
//       ? Math.min(calculatedRadius, 175)
//       : Math.min(calculatedRadius, 235);

//     return {
//       displayImages: imgs,
//       imageWidth: IMAGE_WIDTH,
//       imageHeight: IMAGE_HEIGHT,
//       faceWidth: FACE_WIDTH,
//       radius: RADIUS,
//       spinDuration: mobile ? 34 : 24,
//     };
//   }, [galleryImages, isMobile]);

//   const controls = useAnimation();

//   const startSpin = () => {
//     controls.start({
//       rotateY: [0, -360],

//       transition: {
//         duration: spinDuration,
//         ease: "linear",
//         repeat: Infinity,
//       },
//     });
//   };

//   useEffect(() => {
//     if (!mounted) return;

//     if (autoplay) {
//       startSpin();
//     } else {
//       controls.stop();
//     }
//   }, [autoplay, mounted, spinDuration]);

//   if (!mounted) return null;

//   return (
//     <div
//       className="
//         relative
//         flex
//         h-full
//         w-full
//         items-center
//         justify-center
//         overflow-hidden
//         [perspective:1000px]
//       "
//     >
//       {/* Floor glow */}
//       <div
//         className="
//           pointer-events-none
//           absolute
//           bottom-3
//           left-1/2
//           h-12
//           w-[60%]
//           -translate-x-1/2
//           rounded-full
//           bg-cyan-300/25
//           blur-3xl
//         "
//       />

//       {/* 3D carousel */}
//       <motion.div
//         animate={controls}
//         onMouseEnter={() => {
//           if (autoplay && pauseOnHover) {
//             controls.stop();
//           }
//         }}
//         onMouseLeave={() => {
//           if (autoplay && pauseOnHover) {
//             startSpin();
//           }
//         }}
//         className="
//           relative
//           h-0
//           w-0
//           [transform-style:preserve-3d]
//         "
//         style={{
//           transformStyle: "preserve-3d",
//           willChange: "transform",
//         }}
//       >
//         {displayImages.map((url, i) => {
//           const angle = (360 / displayImages.length) * i;

//           return (
//             <div
//               key={`${url}-${i}`}
//               className="
//                 absolute
//                 left-1/2
//                 top-1/2
//                 [transform-style:preserve-3d]
//               "
//               style={{
//                 width: faceWidth,
//                 height: imageHeight + 8,

//                 /*
//                  * First center the card,
//                  * then place it around the cylinder.
//                  */
//                 marginLeft: -(faceWidth / 2),
//                 marginTop: -((imageHeight + 8) / 2),

//                 transform: `
//                   rotateY(${angle}deg)
//                   translateZ(${radius}px)
//                 `,
//               }}
//             >
//               {/* Card */}
//               <div
//                 className="
//                   group
//                   relative
//                   overflow-hidden
//                   rounded-xl
//                   border
//                   border-white/30
//                   bg-white/10
//                   p-[4px]
//                   shadow-[0_12px_35px_rgba(0,0,0,0.35)]
//                   backdrop-blur-sm
//                 "
//               >
//                 {/* Image */}
//                 <div
//                   className="
//                     relative
//                     overflow-hidden
//                     rounded-[9px]
//                   "
//                   style={{
//                     width: imageWidth,
//                     height: imageHeight,
//                   }}
//                 >
//                   <Image
//                     src={url}
//                     alt="Cybrom campus life"
//                     fill
//                     sizes={`${imageWidth}px`}
//                     className="
//                       object-cover
//                       transition-transform
//                       duration-700
//                       group-hover:scale-110
//                     "
//                   />

//                   {/* Dark gradient */}
//                   <div
//                     className="
//                       pointer-events-none
//                       absolute
//                       inset-0
//                       bg-gradient-to-t
//                       from-black/45
//                       via-transparent
//                       to-white/10
//                     "
//                   />

//                   {/* Shine */}
//                   <div
//                     className="
//                       pointer-events-none
//                       absolute
//                       inset-0
//                       -translate-x-[130%]
//                       skew-x-[-15deg]
//                       bg-gradient-to-r
//                       from-transparent
//                       via-white/25
//                       to-transparent
//                       transition-transform
//                       duration-700
//                       group-hover:translate-x-[130%]
//                     "
//                   />

//                   {/* Inner border */}
//                   <div
//                     className="
//                       pointer-events-none
//                       absolute
//                       inset-0
//                       rounded-[9px]
//                       ring-1
//                       ring-inset
//                       ring-white/10
//                     "
//                   />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </motion.div>
//     </div>
//   );
// }

"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
  motion,
  useAnimation,
  useMotionValue,
} from "motion/react"
import Image from "next/image"

const IMGS = [
  "/images/home_ring/Certification_distribution.webp",
  "/images/home_ring/Cricket_tournament.webp",
  "/images/home_ring/Diwali_Celebrations.webp",
  "/images/home_ring/Holi_Celebration.webp",
  "/images/home_ring/Culture_Day.webp",
  "/images/home_ring/Hackathon.webp",
  "/images/home_ring/picnic.webp",
  "/images/home_ring/Independence_Dayjpg.webp",
]

interface RollingGalleryProps {
  autoplay?: boolean
  pauseOnHover?: boolean
  images?: string[]
}

export default function RollingGallery({
  autoplay = true,
  pauseOnHover = true,
  images = [],
}: RollingGalleryProps) {
  const galleryImages = images.length ? images : IMGS

  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const resize = () => setIsMobile(window.innerWidth <= 640)
    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  /* 🔥 PERFECT GEOMETRY — NO GAPS */
  const { displayImages, faceWidth, radius, cylinderWidth, spinDuration } =
    useMemo(() => {
      const mobile = isMobile
      const imgs = mobile ? galleryImages.slice(0, 6) : galleryImages

      // const IMAGE_WIDTH = mobile ? 140 : 230
      const IMAGE_WIDTH = mobile ? 88 : 95
const IMAGE_HEIGHT = mobile ? 30 : 55
      const BORDER = 6
      const FACE_WIDTH = IMAGE_WIDTH+IMAGE_HEIGHT + BORDER
      const count = imgs.length
      const circumference = FACE_WIDTH * count

      return {
        displayImages: imgs,
        faceWidth: FACE_WIDTH,
        radius: (circumference / (2 * Math.PI))*1.05,
        cylinderWidth: circumference,
        spinDuration: mobile ? 36 : 22,
      }
    }, [galleryImages, isMobile])

  const rotation = useMotionValue(0)
  const controls = useAnimation()

  const startSpin = (angle: number) => {
    controls.start({
      rotateY: [angle, angle - 360],
      transition: {
        duration: spinDuration,
        ease: "linear",
        repeat: Infinity,
      },
    })
  }

  useEffect(() => {
    if (!mounted) return
    autoplay ? startSpin(rotation.get()) : controls.stop()
  }, [autoplay, mounted])

  if (!mounted) return null

  return (
    // <div className="relative w-full overflow-hidden">
    <div className="relative w-full overflow-visible">
      {/* <div className="flex items-center justify-center [perspective:1600px]"> */}
      <div className="relative flex h-full items-center justify-center overflow-visible [perspective:650px]">
        <motion.div
          animate={controls}
          onMouseEnter={() => autoplay && pauseOnHover && controls.stop()}
          onMouseLeave={() =>
            autoplay && pauseOnHover && startSpin(rotation.get())
          }
          style={{
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
          className="relative flex h-[200px] items-center justify-center"
        >
          {displayImages.map((url, i) => (
            <div
              key={i}
              className="absolute flex items-center justify-center"
              style={{
                width: faceWidth,
                // transform: `rotateY(${(360 / displayImages.length) * i}deg) translateZ(${radius}px)`,
                transform: `
  rotateY(${(360 / displayImages.length) * i}deg)
  translateZ(${radius}px)
`,
transformStyle: "preserve-3d",
              }}
            >
              {/* <img
                src={url}
                alt="gallery"
                className="
                  h-[90px] w-[140px]
                  md:h-[110px] md:w-[230px]
                  rounded-[14px]
                  border-[3px] border-white
                "
              /> */}
              {/* <Image
                src={url}
                alt="gallery"
                width={230}
                height={110}
                sizes="(max-width:768px) 140px, 230px"
                className="
    h-[90px] w-[140px]
    md:h-[110px] md:w-[230px]
    rounded-[14px]
    border-[3px] border-white
  "
              /> */}
              <Image
  src={url}
  alt="gallery"
  width={245}
  height={135}
  sizes="(max-width:768px) 150px, 245px"
  className="
    h-[100px] w-[150px]
    md:h-[135px] md:w-[245px]
    rounded-[16px]
    border-[3px] border-white/80
    object-cover
    shadow-[0_20px_50px_rgba(0,0,0,0.45)]
  "
/>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
