// // // interface CourseSnapshotProps {
// // //   modulesCount: number;
// // //   projectsCount: number;
// // //   duration?: string;
// // // }

// // // export default function CourseSnapshot({
// // //   modulesCount,
// // //   projectsCount,
// // //   duration,
// // // }: CourseSnapshotProps) {
// // //   return (
// // //     // <div className="bg-white rounded-3xl border shadow-sm p-6">
// // //     //     <div
// // //     //       className="
// // //     //   rounded-3xl
// // //     //   border
// // //     //   shadow-sm
// // //     //   p-6
// // //     //   bg-gradient-to-br
// // //     //   from-[#F5F8FF]
// // //     //   to-[#abb3c1]
// // //     //   border-[#DCE7FF]
// // //     // "
// // //     //     >
// // //     <div
// // //       className="
// // // rounded-3xl
// // // p-6
// // // bg-gradient-to-b
// // // from-[#0E1845]
// // // to-[#101B3D]
// // // text-white
// // // border
// // // border-white/10
// // // shadow-xl
// // // "
// // //     >
// // //       <h3 className="font-bold text-lg mb-5">📊 Course Snapshot</h3>

// // //       <div className="grid grid-cols-2 gap-4">
// // //         {/* <div className="rounded-2xl border bg-orange-50 p-4 text-center"> */}
// // //         <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
// // //           <div className="text-3xl mb-2">📚</div>
// // //           <div className="text-2xl font-bold">{modulesCount}</div>
// // //           <div className="text-sm text-white/70">Modules</div>
// // //         </div>

// // //         {/* <div className="rounded-2xl border bg-blue-50 p-4 text-center"> */}
// // //         <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
// // //           <div className="text-3xl mb-2">🚀</div>
// // //           <div className="text-2xl font-bold">{projectsCount}</div>
// // //           <div className="text-sm text-white/70">Projects</div>
// // //         </div>

// // //         {/* <div className="rounded-2xl border bg-green-50 p-4 text-center"> */}
// // //         <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
// // //           <div className="text-3xl mb-2">🎯</div>
// // //           <div className="text-sm font-semibold">Industry Training</div>
// // //         </div>

// // //         {/* <div className="rounded-2xl border bg-purple-50 p-4 text-center"> */}
// // //         <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center">
// // //           <div className="text-3xl mb-2">💻</div>
// // //           <div className="text-sm font-semibold">Full Stack</div>
// // //         </div>
// // //         {/* {duration && (
// // //           <div className="mt-4 rounded-2xl border bg-gray-50 p-4">
// // //             <div className="flex items-center gap-3">
// // //               <span className="text-xl">⏰</span>
// // //               <div>
// // //                 <p className="text-xs text-gray-500">Course Duration</p>
// // //                 <p className="font-semibold">{duration ?? "6 months"}</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )} */}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // interface CourseSnapshotProps {
// //   modulesCount: number;
// //   projectsCount: number;
// //   duration?: string;
// //   highlights?: any[];
// // }

// // export default function CourseSnapshot({
// //   modulesCount,
// //   projectsCount,
// //   duration,
// //   highlights = [],
// // }: CourseSnapshotProps) {
// //   const displayHighlights = highlights.slice(0, 4);

// //   return (
// //     <div
// //       className="
// //         rounded-3xl
// //         p-5
// //         bg-gradient-to-b
// //         from-[#0E1845]
// //         to-[#101B3D]
// //         text-white
// //         border
// //         border-white/10
// //         shadow-xl
// //       "
// //     >
// //       <h3 className="font-bold text-lg mb-5">📊 Course Snapshot</h3>

// //       {/* Main Stats */}
// //       <div className="grid grid-cols-2 gap-3">
// //         <div
// //           className="
// //             rounded-2xl
// //             border border-white/10
// //             bg-white/5
// //             p-4
// //             text-center
// //           "
// //         >
// //           <div className="text-2xl mb-1">📚</div>

// //           <div className="text-xl font-bold">{modulesCount}</div>

// //           <div className="text-xs text-white/60">Modules</div>
// //         </div>

// //         <div
// //           className="
// //             rounded-2xl
// //             border border-white/10
// //             bg-white/5
// //             p-4
// //             text-center
// //           "
// //         >
// //           <div className="text-2xl mb-1">🚀</div>

// //           <div className="text-xl font-bold">{projectsCount}</div>

// //           <div className="text-xs text-white/60">Projects</div>
// //         </div>

// //         <div
// //           className="
// //             rounded-2xl
// //             border border-white/10
// //             bg-white/5
// //             p-4
// //             text-center
// //           "
// //         >
// //           <div className="text-2xl mb-1">⏱️</div>

// //           <div className="text-sm font-bold">{duration || "100 Hours"}</div>

// //           <div className="text-xs text-white/60">Duration</div>
// //         </div>

// //         <div
// //           className="
// //             rounded-2xl
// //             border border-white/10
// //             bg-white/5
// //             p-4
// //             text-center
// //           "
// //         >
// //           <div className="text-2xl mb-1">🏆</div>

// //           <div className="text-sm font-bold">Certificate</div>

// //           <div className="text-xs text-white/60">Completion</div>
// //         </div>
// //       </div>

// //       {/* Highlights */}
// //       {displayHighlights.length > 0 && (
// //         <div className="mt-6">
// //           <h4 className="text-sm font-semibold text-white mb-3">
// //             What You Get
// //           </h4>

// //           <div className="space-y-2">
// //             {displayHighlights.map((highlight) => (
// //               <div
// //                 key={highlight._id}
// //                 className="
// //                   flex
// //                   items-center
// //                   gap-2
// //                   rounded-xl
// //                   bg-white/5
// //                   border
// //                   border-white/10
// //                   px-3
// //                   py-2
// //                 "
// //               >
// //                 <span
// //                   className="
// //                     flex
// //                     h-5
// //                     w-5
// //                     shrink-0
// //                     items-center
// //                     justify-center
// //                     rounded-full
// //                     bg-orange-500
// //                     text-[11px]
// //                     font-bold
// //                   "
// //                 >
// //                   ✓
// //                 </span>

// //                 <span
// //                   className="
// //                     min-w-0
// //                     text-xs
// //                     leading-4
// //                     text-white/80
// //                   "
// //                 >
// //                   {highlight.title}
// //                 </span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// interface CourseSnapshotProps {
//   modulesCount: number;
//   projectsCount: number;
//   duration?: string;
//   highlights?: any[];
// }

// export default function CourseSnapshot({
//   modulesCount,
//   projectsCount,
//   duration,
//   highlights = [],
// }: CourseSnapshotProps) {
//   const displayHighlights = highlights.slice(0, 4);

//   return (
//     <div
//       className="
//         rounded-3xl
//         p-5
//         bg-gradient-to-b
//         from-[#0E1845]
//         to-[#101B3D]
//         text-white
//         border
//         border-white/10
//         shadow-xl
//       "
//     >
//       <h3 className="font-bold text-lg mb-5">📊 Course Snapshot</h3>

//       {/* Main Stats */}
//       <div className="grid grid-cols-2 gap-3">
//         <div
//           className="
//             rounded-2xl
//             border border-white/10
//             bg-white/5
//             p-4
//             text-center
//           "
//         >
//           <div className="text-2xl mb-1">📚</div>

//           <div className="text-xl font-bold">{modulesCount}</div>

//           <div className="text-xs text-white/60">Modules</div>
//         </div>

//         <div
//           className="
//             rounded-2xl
//             border border-white/10
//             bg-white/5
//             p-4
//             text-center
//           "
//         >
//           <div className="text-2xl mb-1">🚀</div>

//           <div className="text-xl font-bold">{projectsCount}</div>

//           <div className="text-xs text-white/60">Projects</div>
//         </div>

//         <div
//           className="
//             rounded-2xl
//             border border-white/10
//             bg-white/5
//             p-4
//             text-center
//           "
//         >
//           <div className="text-2xl mb-1">⏱️</div>

//           <div className="text-sm font-bold">{duration || "100 Hours"}</div>

//           <div className="text-xs text-white/60">Duration</div>
//         </div>

//         <div
//           className="
//             rounded-2xl
//             border border-white/10
//             bg-white/5
//             p-4
//             text-center
//           "
//         >
//           <div className="text-2xl mb-1">🏆</div>

//           <div className="text-sm font-bold">Certificate</div>

//           <div className="text-xs text-white/60">Completion</div>
//         </div>
//       </div>

//       {/* Highlights */}
//       {displayHighlights.length > 0 && (
//         <div className="mt-6">
//           <h4 className="text-sm font-semibold text-white mb-3">
//             What You Get
//           </h4>

//           <div className="space-y-2">
//             {displayHighlights.map((highlight) => (
//               <div
//                 key={highlight._id}
//                 className="
//                   flex
//                   items-center
//                   gap-2
//                   rounded-xl
//                   bg-white/5
//                   border
//                   border-white/10
//                   px-3
//                   py-2
//                 "
//               >
//                 <span
//                   className="
//                     flex
//                     h-5
//                     w-5
//                     shrink-0
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-orange-500
//                     text-[11px]
//                     font-bold
//                   "
//                 >
//                   ✓
//                 </span>

//                 <span
//                   className="
//                     min-w-0
//                     text-xs
//                     leading-4
//                     text-white/80
//                   "
//                 >
//                   {highlight.title}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

interface CourseSnapshotProps {
  modulesCount?: number;
  projectsCount?: number;
  duration?: string;
  highlights?: any[];
  careerOutcomes?: any[];
}

function getCareerTitle(career: any): string {
  if (typeof career === "string") return career;

  return (
    career?.title ||
    career?.name ||
    career?.role ||
    career?.jobTitle ||
    "Career Role"
  );
}

function getCareerSalary(career: any): string | null {
  if (!career || typeof career === "string") return null;

  const salary =
    career?.salary ||
    career?.salaryRange ||
    career?.averageSalary ||
    career?.package ||
    career?.ctc;

  return salary ? String(salary) : null;
}

function getHighlightTitle(highlight: any): string {
  if (typeof highlight === "string") return highlight;

  return (
    highlight?.title || highlight?.name || highlight?.label || "Course Benefit"
  );
}

export default function CourseSnapshot({
  highlights = [],
  careerOutcomes = [],
}: CourseSnapshotProps) {
  const displayCareers = careerOutcomes.slice(0, 5);
  const displayHighlights = highlights.slice(0, 4);

  return (
    <aside
      className="
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-gradient-to-b
        from-[#101B4A]
        via-[#111C45]
        to-[#0D1738]
        p-5
        text-white
        shadow-[0_20px_50px_rgba(3,8,35,0.35)]
      "
    >
      {/* =====================================================
          SUBTLE DECORATIVE GLOW
          ===================================================== */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-16
          -top-16
          h-40
          w-40
          rounded-full
          bg-orange-500/[0.07]
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-20
          -left-16
          h-40
          w-40
          rounded-full
          bg-blue-500/[0.08]
          blur-3xl
        "
      />

      {/* =====================================================
          HEADER
          ===================================================== */}
      <div className="relative mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/[0.07]
              text-base
            "
          >
            📊
          </div>

          <div>
            <h3 className="text-[16px] font-bold leading-5 text-white">
              Course Snapshot
            </h3>

            <p className="mt-0.5 text-[10px] text-white/40">
              Your career roadmap
            </p>
          </div>
        </div>

        {displayCareers.length > 0 && (
          <span
            className="
              rounded-full
              border
              border-orange-400/20
              bg-orange-500/10
              px-2.5
              py-1
              text-[9px]
              font-bold
              uppercase
              tracking-wide
              text-orange-300
            "
          >
            Job Roles
          </span>
        )}
      </div>

      {/* =====================================================
          CAREER OUTCOMES
          ===================================================== */}
      <section className="relative">
        <div className="mb-3.5 flex items-center gap-2">
          <div
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-lg
              bg-orange-500/10
              text-sm
            "
          >
            🎯
          </div>

          <div>
            <h4 className="text-[13px] font-bold text-white">
              Career Outcomes
            </h4>

            <p className="text-[10px] text-white/40">Roles you can target</p>
          </div>
        </div>

        {displayCareers.length > 0 ? (
          <div className="space-y-2">
            {displayCareers.map((career, index) => {
              const title = getCareerTitle(career);
              const salary = getCareerSalary(career);

              return (
                <div
                  key={career?._id || `${title}-${index}`}
                  className="
                    group
                    flex
                    min-h-[50px]
                    items-center
                    gap-3
                    rounded-[15px]
                    border
                    border-white/[0.08]
                    bg-white/[0.045]
                    px-3
                    py-2.5
                    transition-all
                    duration-200
                    hover:border-orange-400/20
                    hover:bg-white/[0.075]
                  "
                >
                  {/* Role icon */}
                  <div
                    className="
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center
                      rounded-[10px]
                      border
                      border-white/[0.08]
                      bg-[#18265A]
                      text-sm
                    "
                  >
                    💼
                  </div>

                  {/* Role information */}
                  <div className="min-w-0 flex-1">
                    <p
                      className="
                        truncate
                        text-[12px]
                        font-semibold
                        leading-4
                        text-white/95
                      "
                    >
                      {title}
                    </p>

                    {salary && (
                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="text-[9px] text-white/35">Avg.</span>

                        <span className="truncate text-[10px] font-medium text-emerald-300/80">
                          {salary}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Arrow */}
                  <div
                    className="
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-white/[0.05]
                      text-[11px]
                      text-white/35
                      transition-all
                      duration-200
                      group-hover:bg-orange-500/10
                      group-hover:text-orange-300
                    "
                  >
                    →
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="
              rounded-[15px]
              border
              border-dashed
              border-white/10
              bg-white/[0.03]
              px-4
              py-5
              text-center
            "
          >
            <div className="mb-1 text-lg">🎯</div>

            <p className="text-xs font-medium text-white/60">
              Career outcomes coming soon
            </p>
          </div>
        )}
      </section>

      {/* =====================================================
          DIVIDER
          ===================================================== */}
      {displayHighlights.length > 0 && (
        <div className="my-5 h-px bg-white/[0.07]" />
      )}

      {/* =====================================================
          WHAT YOU GET
          ===================================================== */}
      {displayHighlights.length > 0 && (
        <section className="relative">
          <div className="mb-3.5 flex items-center gap-2">
            <div
              className="
                flex
                h-7
                w-7
                items-center
                justify-center
                rounded-lg
                bg-emerald-500/10
                text-sm
              "
            >
              ✨
            </div>

            <div>
              <h4 className="text-[13px] font-bold text-white">What You Get</h4>

              <p className="text-[10px] text-white/40">
                Included with the course
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {displayHighlights.map((highlight, index) => {
              const title = getHighlightTitle(highlight);

              return (
                <div
                  key={highlight?._id || `${title}-${index}`}
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-2.5
                    rounded-[13px]
                    border
                    border-white/[0.07]
                    bg-white/[0.035]
                    px-3
                    py-2.5
                  "
                >
                  <span
                    className="
                      flex
                      h-5
                      w-5
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-orange-500
                      text-[9px]
                      font-bold
                      text-white
                      shadow-[0_3px_10px_rgba(249,115,22,0.25)]
                    "
                  >
                    ✓
                  </span>

                  <span
                    className="
                      min-w-0
                      text-[11px]
                      font-medium
                      leading-4
                      text-white/70
                    "
                  >
                    {title}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =====================================================
          BOTTOM ACCENT
          ===================================================== */}
      <div
        aria-hidden="true"
        className="
          absolute
          bottom-0
          left-8
          right-8
          h-px
          bg-gradient-to-r
          from-transparent
          via-orange-400/20
          to-transparent
        "
      />
    </aside>
  );
}