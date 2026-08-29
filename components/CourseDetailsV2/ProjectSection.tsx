// interface ProjectsSectionProps {
//   projects: any[];
// }

// export default function ProjectsSection({ projects }: ProjectsSectionProps) {
//   if (!projects?.length) return null;

//   return (
//     <div className="bg-white rounded-3xl border shadow-sm p-6">
//       <h3 className="text-xl font-semibold mb-5">Projects You'll Build</h3>

//       <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
//         {projects.map((project) => (
//           <div
//             key={project._id}
//             className="
//               overflow-hidden
//               rounded-2xl
//               border
//               bg-white
//               hover:shadow-lg
//               transition-all
//             "
//           >
//             {project.image && (
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-48 object-cover"
//               />
//             )}

//             <div className="p-4">
//               <h4 className="font-semibold text-lg">{project.title}</h4>

//               {project.description && (
//                 <p className="text-sm text-gray-600 mt-2 line-clamp-3">
//                   {project.description}
//                 </p>
//               )}

//               {project.difficulty && (
//                 <span
//                   className="
//                     inline-block
//                     mt-4
//                     px-3
//                     py-1
//                     rounded-full
//                     text-xs
//                     font-medium
//                     bg-orange-100
//                     text-orange-700
//                   "
//                 >
//                   {project.difficulty}
//                 </span>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// interface ProjectsSectionProps {
//   projects: any[];
// }

// export default function ProjectsSection({ projects }: ProjectsSectionProps) {
//   if (!projects?.length) return null;

//   console.log(projects);
//   return (
//     <div className="bg-white rounded-3xl border shadow-sm p-6">
//       <div className="mb-6">
//         <div className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-600">
//           Portfolio Projects
//         </div>

//         <h2 className="mt-3 text-2xl font-bold">Build Real World Projects</h2>
//       </div>

//       {/* <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"> */}
//       {/* <div className="grid grid-cols-2 gap-4">
//         {projects.map((project, index) => {
//           const isLastOdd =
//             projects.length % 2 !== 0 && index === projects.length - 1;

//           return (
//             <div
//               key={project._id}
//               className={`
//         flex items-center gap-3
//         p-4
//         rounded-xl
//         border
//         bg-white
//         hover:shadow-md
//         transition-all
//         ${isLastOdd ? "col-span-2" : ""}
//       `}
//             >
//               <img
//                 src={project?.mediaAssetId?.fileUrl}
//                 alt={project.title}
//                 className="
// w-24
// h-20
// md:w-28
// md:h-24

//           object-cover
//           rounded-lg
//           shrink-0
//         "
//               />

//               <h4 className="font-semibold text-sm md:text-base">
//                 {project.title}
//               </h4>
//             </div>
//           );
//         })}
//       </div> */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {projects.map((project) => (
//           <div
//             key={project._id}
//             className="
//         flex items-center gap-3
//         p-3
//         rounded-xl
//         border
//         bg-white
//         hover:shadow-md
//         transition-all
//       "
//           >
//             <img
//               src={project?.mediaAssetId?.fileUrl}
//               alt={project.title}
//               className="
//           w-20
//           h-16
//           sm:w-24
//           sm:h-20
//           object-cover
//           rounded-lg
//           shrink-0
//         "
//             />

//             <h4
//               className="
//           font-semibold
//           text-sm
//           leading-5
//           line-clamp-2
//         "
//             >
//               {project.title}
//             </h4>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
interface ProjectsSectionProps {
  projects: any[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  if (!projects?.length) return null;

  return (
    <div className="bg-white rounded-3xl border shadow-sm p-5">
      {/* Header */}
      <div className="mb-5">
        <div className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-600">
          Portfolio Projects
        </div>

        <h2 className="mt-3 text-xl font-bold leading-tight text-slate-900">
          Build Real World Projects
        </h2>
      </div>

      {/* Projects */}
      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project._id}
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-slate-200
              bg-white
              p-3
              transition-all
              duration-200
              hover:border-orange-300
              hover:bg-orange-50
              hover:shadow-sm
            "
          >
            {/* Image */}
            <div className="w-16 h-14 shrink-0 overflow-hidden rounded-lg bg-slate-50">
              <img
                src={project?.mediaAssetId?.fileUrl}
                alt={project?.title || "Project"}
                className="w-full h-full object-contain p-1"
              />
            </div>

            {/* Text */}
            <div className="min-w-0 flex-1">
              <h4
                className="
                  text-sm
                  font-semibold
                  leading-5
                  text-slate-900
                  line-clamp-2
                  break-words
                "
              >
                {project?.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}