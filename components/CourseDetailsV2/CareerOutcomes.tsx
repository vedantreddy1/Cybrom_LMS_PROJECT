// // interface CareerOutcomesProps {
// //   careers: any[];
// // }

// // export default function CareerOutcomes({ careers }: CareerOutcomesProps) {
// //   if (!careers?.length) return null;

// //   return (
// //     <div className="bg-white rounded-3xl border shadow-sm p-6">
// //       <h3 className="text-xl font-semibold mb-5">Career Opportunities</h3>

// //       <div className="mb-5 rounded-2xl bg-gradient-to-r from-orange-400 to-orange-500 p-5 text-white shadow-lg">
// //         <p className="text-xs opacity-90">Average Starting Salary</p>

// //         <h4 className="mt-2 text-2xl font-bold">3-6 LPA</h4>

// //         <p className="mt-1 text-xs opacity-90">Based on role & experience</p>
// //       </div>
// //       <div className="grid md:grid-cols-2 gap-4">
// //         {careers.map((career) => (
// //           <div
// //             key={career._id}
// //             className="
// //               rounded-2xl
// //               border
// //               p-5
// //               bg-gradient-to-br
// //               from-orange-50
// //               to-white
// //               hover:shadow-lg
// //               transition-all
// //             "
// //           >
// //             <h4 className="font-semibold text-lg">{career.role}</h4>

// //             {career.salaryRange && (
// //               <p className="text-orange-600 font-medium mt-2">
// //                 {career.salaryRange}
// //               </p>
// //             )}
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }
// interface CareerOutcomesProps {
//   careers: any[];
// }

// export default function CareerOutcomes({ careers }: CareerOutcomesProps) {
//   if (!careers?.length) return null;

//   return (
//     <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-bold text-slate-900">Career Outcomes</h3>

//         <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
//           Job Roles
//         </span>
//       </div>

//       {/* Salary */}
//       <div className="rounded-2xl bg-gradient-to-r from-orange-400 to-orange-500 px-4 py-3.5 text-white mb-4">
//         <p className="text-[11px] opacity-90">Average Starting Salary</p>

//         <div className="flex items-end justify-between gap-2">
//           <h4 className="text-2xl font-bold leading-none mt-1">3–6 LPA</h4>

//           <span className="text-[10px] opacity-90">
//             Based on role & experience
//           </span>
//         </div>
//       </div>

//       {/* Roles */}
//       <div className="space-y-2">
//         {careers.map((career) => (
//           <div
//             key={career._id}
//             className="
//               flex
//               items-center
//               justify-between
//               gap-3
//               rounded-xl
//               border
//               border-slate-200
//               bg-slate-50
//               px-3.5
//               py-2.5
//               transition
//               hover:border-orange-200
//               hover:bg-orange-50
//             "
//           >
//             <div className="flex items-center gap-2.5 min-w-0">
//               <span
//                 className="
//                   flex
//                   h-7
//                   w-7
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-lg
//                   bg-orange-100
//                   text-orange-500
//                   text-xs
//                 "
//               >
//                 ✓
//               </span>

//               <span className="text-sm font-medium text-slate-800 truncate">
//                 {career.role}
//               </span>
//             </div>

//             {career.salaryRange && (
//               <span className="shrink-0 text-xs font-semibold text-orange-600">
//                 {career.salaryRange}
//               </span>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

interface CareerOutcomesProps {
  careers: any[];
}

export default function CareerOutcomes({ careers }: CareerOutcomesProps) {
  if (!careers?.length) return null;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-slate-900">Career Outcomes</h3>

        <span className="text-[11px] font-medium text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
          Job Roles
        </span>
      </div>

      {/* Salary */}
      {/* <div className="flex items-center justify-between rounded-xl bg-orange-500 px-3.5 py-2.5 text-white mb-3">
        <div>
          <p className="text-[10px] opacity-90">Average Starting Salary</p>

          <h4 className="text-xl font-bold leading-tight">3–6 LPA</h4>
        </div>

        <span className="text-[10px] opacity-90">Starting range</span>
      </div> */}

      {/* Career Roles */}
      <div className="space-y-1.5">
        {careers.map((career) => (
          <div
            key={career._id}
            className="
              flex
              items-center
              justify-between
              gap-2
              rounded-lg
              border
              border-slate-200
              px-3
              py-2
              bg-slate-50
            "
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="
                flex
                h-5
                w-5
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-orange-100
                text-orange-500
                text-[10px]
              "
              >
                ✓
              </span>

              <span className="text-xs font-medium text-slate-700">
                {career.role}
              </span>
            </div>

            {career.salaryRange && (
              <span className="shrink-0 text-xs font-semibold text-orange-600">
                {career.salaryRange}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}