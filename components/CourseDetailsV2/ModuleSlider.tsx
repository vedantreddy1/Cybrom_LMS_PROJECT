"use client";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ModuleSliderProps {
  modules: any[];
  activeIndex: number;
  onChange: (index: number) => void;
}

export default function ModuleSlider({
  modules,
  activeIndex,
  onChange,
}: ModuleSliderProps) {
  // const [emblaRef] = useEmblaCarousel({
  //   dragFree: true,
  //   containScroll: "trimSnaps",
  // });
  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
  });
  // return (
  //   <div className="flex gap-5 overflow-x-auto pb-4 px-1">
  //     <EmblaCarousel>
  //       {modules.map((module, index) => (
  //         <button
  //           key={index}
  //           onClick={() => onChange(index)}
  //           className={`
  //   min-w-[180px]
  //   px-4
  //   py-3
  //   rounded-xl
  //   border
  //   text-left
  //   transition-all
  //   ${
  //     activeIndex === index
  //       ? "bg-orange-500 text-white border-orange-400"
  //       : "bg-[#101B45] text-white border-[#24315F]"
  //   } `}
  //         >
  {
    /* <div className="flex items-center justify-between"> */
  }
  {
    /* <div
              className={`
    text-3xl
    font-bold
    mb-3
    ${activeIndex === index ? "text-white/90" : "text-orange-400"}
  `}
            >
              {String(index + 1).padStart(2, "0")}
            </div>

            <span
              className={`text-xs px-2 py-1 rounded-full ${
                activeIndex === index
                  ? "bg-white/20"
                  : "bg-orange-50 text-orange-600"
              }`}
            >
              Module
            </span>
          </div> */
  }

  {
    /* {module.imageURL && (
            <div className="mt-4 flex justify-center">
              <img
                src={module.imageURL}
                alt={module.title}
                className="
    absolute
    right-3
    top-15
    w-14
    h-14
    object-contain
    opacity-90
  "
              />
            </div>
          )}
          <h3 className="font-semibold text-lg mt-4">{module.title}</h3>
          <p
            className={`
    mt-2
    text-sm
    ${activeIndex === index ? "text-white/80" : "text-gray-300"}
  `}
          >
            {module.duration?.value || 0} {module.duration?.unit || ""}
          </p> */
  }

  // <div className="flex items-center gap-2">
  //   <img
  //     src={module.imageURL}
  //     alt={module.title}
  //     className="w-8 h-8 object-contain"
  //   />

  //   <div>
  //     <div className="text-l font-bold mb-2">
  //       {String(index + 1).padStart(2, "0")}
  //     </div>
  //     <h3 className="font-bold text-xl leading-tight">
  //       {module.title}
  //     </h3>

  //     <p className="text-xs opacity-80">
  //       {module.duration?.value} {module.duration?.unit}
  //     </p>
  //   </div>
  // </div>
  {
    /* <div
            className="mt-4 h-1 rounded-full"
            style={{
              backgroundColor:
                activeIndex === index
                  ? "#ffffff"
                  : module.colorCode || "#f97316",
            }}
          /> */
  }
  //       </button>
  //     ))}
  //   </EmblaCarousel>
  // </div>
  // );
  //   return (
  //     <div className="relative rounded-3xl bg-[#0C123D] p-4">
  //       <button>◀</button>

  //       <div className="overflow-hidden" ref={emblaRef}>
  //         <div className="flex">
  //           {modules.map((module, index) => (
  //             <button
  //               key={index}
  //               onClick={() => onChange(index)}
  //               className={`
  //               min-w-[180px]
  // h-[80px]
  //                mr-4
  //     shrink-0
  //               rounded-2xl
  //               border
  //               px-4
  //               py-4
  //               text-left
  //               transition-all

  //               ${
  //                 activeIndex === index
  //                   ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white border-orange-400 shadow-lg"
  //                   : "bg-[#101B45] text-white border-[#24315F]"
  //               }
  //             `}
  //             >
  //               <div className="flex items-center gap-3">
  //                 {module.imageURL && (
  //                   <img
  //                     src={module.imageURL}
  //                     alt={module.title}
  //                     className="w-10 h-10 object-contain"
  //                   />
  //                 )}

  //                 <div>
  //                   <p className="text-xs opacity-70">
  //                     {String(index + 1).padStart(2, "0")}
  //                   </p>

  //                   <h3 className="font-semibold">{module.title}</h3>

  //                   <p className="text-sm opacity-80">
  //                     {module.duration?.value || 0} {module.duration?.unit || ""}
  //                   </p>
  //                 </div>
  //               </div>
  //             </button>
  //           ))}
  //         </div>
  //       </div>
  //       <button>▶</button>
  //     </div>
  //   );

//   return (
//     // <div className="relative rounded-3xl bg-[#21297f8c] p-4">
//     <div
//       className="
//     relative
//     rounded-3xl
//     bg-[#18245A]/55
//     border
//     border-white/10
//     backdrop-blur-md
//     p-4
//   "
//     >
//       <div className="flex items-center gap-3">
//         <div className="hidden md:block">
//           <button
//             onClick={() => emblaApi?.scrollPrev()}
//             className="
//         h-10
//         w-10
//         shrink-0
//         rounded-full
//         border
//         border-white/10
//         bg-white/5
//         text-white
//         flex
//         items-center
//         justify-center
//         hover:bg-white/10
//       "
//           >
//             <ChevronLeft size={20} />
//           </button>
//         </div>
//         <div className="overflow-hidden flex-1" ref={emblaRef}>
//           <div className="flex">
//             {modules.map((module, index) => (
//               <button
//                 key={index}
//                 onClick={() => onChange(index)}
//                 className={`
//                 relative
// overflow-hidden
// min-w-[210px]
// md:min-w-[190px]
// h-[100px]
// md:h-[100px]
// mr-3
// shrink-0
// rounded-2xl
// border
// px-4
// py-3
// text-left
// transition-all
// duration-300
// hover:-translate-y-1
//                 ${
//                   activeIndex === index
//                     ? // ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white border-orange-400 shadow-lg"
//                       "bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 shadow-[0_12px_30px_rgba(249,115,22,0.45)] text-white"
//                     : // : "bg-[#101B45] text-white border-[#24315F]"
//                       "bg-gradient-to-b from-[#18245A]to-[#0F173D] border-[#2D3C77] shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)] text-white"
//                 }
//               `}
//               >
//                 <div className="flex items-center gap-3">
//                   {module.imageURL && (
//                     <img
//                       src={module.imageURL}
//                       alt={module.title}
//                       className="w-8 h-8 md:w-10 md:h-10 object-contain"
//                     />
//                   )}

//                   <div>
//                     <p className="text-xs opacity-70">
//                       {String(index + 1).padStart(2, "0")}
//                     </p>

//                     {/* <h3 className="font-semibold text-xs md:text-sm leading-tight"> */}

//                     <h3 className="font-semibold text-sm leading-tight">
//                       {" "}
//                       {module.title}
//                     </h3>

//                     <p className="text-xs opacity-80">
//                       {/* {module.duration?.value || "4 weeks"}{" "} */}
//                       {module.duration?.unit || ""}
//                     </p>
//                   </div>
//                 </div>
//               </button>
//             ))}
//           </div>
//         </div>
//         <div className="hidden md:block">
//           <button
//             onClick={() => emblaApi?.scrollNext()}
//             className="
//         h-10
//         w-10
//         shrink-0
//         rounded-full
//         border
//         border-white/10
//         bg-white/5
//         text-white
//         flex
//         items-center
//         justify-center
//         hover:bg-white/10
//       "
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
return (
  <div
    className="
      relative
      rounded-3xl
      bg-white/[0.025]
      border
      border-white/[0.08]
      backdrop-blur-md
      p-4
    "
  >
    <div className="flex items-center gap-3">
      {/* LEFT ARROW */}
      <div className="hidden md:block">
        <button
          onClick={() => emblaApi?.scrollPrev()}
          className="
            group
            h-10
            w-10
            shrink-0
            rounded-full
            border
            border-white/15
            bg-white/[0.06]
            text-white
            flex
            items-center
            justify-center
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_6px_15px_rgba(0,0,0,0.3)]
            transition-all
            duration-200
            hover:bg-white/[0.12]
            hover:-translate-y-0.5
            hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.4)]
          "
        >
          <ChevronLeft
            size={20}
            className="transition-transform group-hover:-translate-x-0.5"
          />
        </button>
      </div>

      {/* SLIDER */}
      <div className="overflow-hidden flex-1" ref={emblaRef}>
        <div className="flex">
          {modules.map((module, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={index}
                onClick={() => onChange(index)}
                className={`
                  group
                  relative
                  overflow-hidden
                  min-w-[210px]
                  md:min-w-[190px]
                  h-[100px]
                  mr-3
                  shrink-0
                  rounded-2xl
                  border
                  px-4
                  py-3
                  text-left
                  transition-all
                  duration-300

                  ${
                    // isActive
                    //   ? `
                    //   border-orange-300/70
                    //   bg-gradient-to-br
                    //   from-[#FF9A3D]
                    //   via-[#FF7414]
                    //   to-[#D94A00]

                    //   shadow-[0_8px_0_#A63A00,0_14px_25px_rgba(249,115,22,0.40),inset_0_1px_1px_rgba(255,255,255,0.45)]

                    //   hover:-translate-y-1
                    //   hover:shadow-[0_10px_0_#A63A00,0_18px_32px_rgba(249,115,22,0.5),inset_0_1px_1px_rgba(255,255,255,0.5)]
                    // `
                    isActive
                      ? `
    border-white
    bg-gradient-to-br
    from-[#FFFFF]
    via-[#F4F6fFA]
    to-[#D9DFEA]

    text-[#0B1235]

    shadow-[0_8px_0_#AAB4C7,0_14px_28px_rgba(0,0,0,0.25),inset_0_2px_2px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(80,95,125,0.22)]

    hover:-translate-y-1
    hover:shadow-[0_10px_0_#9DA8BC,0_18px_34px_rgba(0,0,0,0.28),inset_0_2px_2px_rgba(255,255,255,1),inset_0_-3px_6px_rgba(80,95,125,0.25)]
  `
                      : `
                      border-white/[0.12]

                      bg-gradient-to-br
                      from-[#24356F]
                      via-[#18275B]
                      to-[#0D163A]

                      shadow-[0_7px_0_#080F2C,0_12px_22px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.14)]

                      hover:-translate-y-1
                      hover:shadow-[0_9px_0_#080F2C,0_16px_28px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.2)]
                      hover:border-white/20
                    `
                  }
                `}
              >
                {/* TOP GLASS HIGHLIGHT */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-x-0
                    top-0
                    h-px
                    bg-white/30
                  "
                />

                {/* LIGHT REFLECTION */}
                <div
                  className={`
                    pointer-events-none
                    absolute
                    -right-8
                    -top-10
                    h-24
                    w-24
                    rounded-full
                    blur-2xl
                    transition-opacity
                    duration-300

                    ${
                      isActive
                        ? "bg-white/20 opacity-100"
                        : "bg-blue-300/10 opacity-0 group-hover:opacity-100"
                    }
                  `}
                />

                {/* CONTENT */}
                <div className="relative flex items-center gap-3">
                  {/* MODULE IMAGE */}
                  {module.imageURL && (
                    <div
                      className={`
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl

                        ${
                          isActive
                            ? "bg-white/15 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35)]"
                            : "bg-white/[0.06] shadow-[inset_0_1px_2px_rgba(255,255,255,0.12)]"
                        }
                      `}
                    >
                      <img
                        src={module.imageURL}
                        alt={module.title}
                        className="h-8 w-8 object-contain"
                      />
                    </div>
                  )}

                  {/* TEXT */}
                  <div className="min-w-0">
                    <p
                      className={`
                        text-xs
                        font-medium
                        ${isActive ? "text-white/80" : "text-white/45"}
                      `}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3
                      className={`
                        mt-0.5
                        truncate
                        text-sm
                        font-bold
                        leading-tight
                        ${isActive ? "text-white" : "text-white/90"}
                      `}
                    >
                      {module.title}
                    </h3>

                    <p
                      className={`
                        mt-1
                        text-xs
                        ${isActive ? "text-white/75" : "text-white/45"}
                      `}
                    >
                      {module.duration?.unit || ""}
                    </p>
                  </div>
                </div>

                {/* BOTTOM DEPTH LINE */}
                <div
                  className={`
                    absolute
                    bottom-0
                    left-0
                    right-0
                    h-[2px]

                    ${isActive ? "bg-orange-300/60" : "bg-black/30"}
                  `}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT ARROW */}
      <div className="hidden md:block">
        <button
          onClick={() => emblaApi?.scrollNext()}
          className="
            group
            h-10
            w-10
            shrink-0
            rounded-full
            border
            border-white/15
            bg-white/[0.06]
            text-white
            flex
            items-center
            justify-center
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_6px_15px_rgba(0,0,0,0.3)]
            transition-all
            duration-200
            hover:bg-white/[0.12]
            hover:-translate-y-0.5
            hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.4)]
          "
        >
          <ChevronRight
            size={20}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  </div>
);
}
