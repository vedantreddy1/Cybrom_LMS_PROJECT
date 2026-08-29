// // import Image from "next/image";
// // interface MasterGridProps {
// //   title: string;
// //   items: any[];
// // }

// // // export default function TechnologyGrid({ technologies }: TechnologyGridProps) {
// // export default function MasterGrid({ title, items }: MasterGridProps) {
// //   if (!items?.length) return null;

// //   return (
// //     <div className="bg-white rounded-3xl border shadow-sm p-6">
// //       <h3 className="text-xl font-semibold mb-5">{title}</h3>

// //       {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> */}
// //       {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"> */}
// //       {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"> */}
// //       {/* <div className=" flex flex-wrap gap-3"> */}
// //       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
// //         {items.map((tech: any) => (
// //           //           <div
// //           //             key={tech._id}
// //           //             className="
// //           // relative
// //           // group
// //           // bg-white
// //           // border
// //           // rounded-xl
// //           // p-4
// //           // shadow-sm
// //           // hover:shadow-md
// //           // transition-all
// //           // "
// //           //             style={{
// //           //               borderColor: tech.color || "#e5e7eb",
// //           //             }}
// //           //           >
// //           //             <div className=" flex justify-center">
// //           //               <div
// //           //                 className="w-12 h-12 rounded-2xl flex items-center justify-center"
// //           //                 style={{
// //           //                   backgroundColor: tech.color ? `${tech.color}15` : "#f5f5f5",
// //           //                 }}
// //           //               >
// //           //                 {tech.icon && (
// //           //                   <img
// //           //                     src={tech.icon}
// //           //                     alt={tech.name}
// //           //                     className="w-7 h-7 object-contain"
// //           //                   />
// //           //                 )}
// //           //               </div>
// //           //             </div>

// //           //             <div className="mt-2 text-center">
// //           //               <h4 className="font-semibold">{tech.name}</h4>

// //           //               <span
// //           //                 className="inline-block mt-2 text-xs px-2 py-1 rounded-full"
// //           //                 style={{
// //           //                   backgroundColor: tech.color ? `${tech.color}15` : "#f3f4f6",
// //           //                   color: tech.color || "#6b7280",
// //           //                 }}
// //           //               >
// //           //                 {tech.category}
// //           //               </span>
// //           //             </div>
// //           //             <div
// //           //               className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
// //           //               style={{
// //           //                 backgroundColor: tech.color,
// //           //               }}
// //           //             />
// //           //           </div>

// //           <div
// //             key={tech._id}
// //             className="
// //       inline-flex
// //       items-center
// //       gap-2
// //       px-4
// //       py-3
// //       rounded-xl
// //       border
// //       bg-white
// //       shadow-sm
// //       hover:shadow-md
// //       transition-all
// //       "
// //             style={{
// //               borderColor: tech.color || "#e5e7eb",
// //             }}
// //           >
// //             {/* {tech.icon && (
// //                   <img
// //                     src={tech.icon}
// //                     alt={tech.name}
// //                     className="w-8 h-8 object-contain"
// //                   />
// //                 )} */}
// //             {tech.mediaAssetId?.fileUrl && (
// //               <Image
// //                 src={tech.mediaAssetId.fileUrl}
// //                 alt={tech.name}
// //                 width={32}
// //                 height={32}
// //                 className="w-8 h-8 object-contain"
// //               />
// //             )}

// //             <span className="font-medium text-sm">{tech.name}</span>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // import Image from "next/image";

// // interface MasterGridProps {
// //   title: string;
// //   items: any[];
// // }

// // export default function MasterGrid({ title, items }: MasterGridProps) {
// //   if (!items?.length) return null;

// //   return (
// //     <div className="bg-white rounded-3xl border shadow-sm p-6">
// //       <h3 className="text-xl font-semibold mb-5">{title}</h3>

// //       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
// //         {items.map((tech: any) => (
// //           <div
// //             key={tech._id}
// //             className="
// //               flex
// //               items-center
// //               gap-2.5
// //               min-w-0
// //               rounded-xl
// //               border
// //               bg-white
// //               px-3
// //               py-3
// //               shadow-sm
// //               transition-all
// //               duration-200
// //               hover:shadow-md
// //               hover:border-orange-300
// //             "
// //             style={{
// //               borderColor: tech.color || "#e5e7eb",
// //             }}
// //           >
// //             {/* Icon */}
// //             {tech.mediaAssetId?.fileUrl && (
// //               <div className="w-8 h-8 shrink-0 flex items-center justify-center">
// //                 <Image
// //                   src={tech.mediaAssetId.fileUrl}
// //                   alt={tech.name || "Technology"}
// //                   width={32}
// //                   height={32}
// //                   className="w-8 h-8 object-contain"
// //                 />
// //               </div>
// //             )}

// //             {/* Name */}
// //             <span
// //               className="
// //                 min-w-0
// //                 flex-1
// //                 text-sm
// //                 font-medium
// //                 leading-5
// //                 text-slate-800
// //                 break-words
// //               "
// //             >
// //               {tech.name}
// //             </span>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import Image from "next/image";

// interface MasterGridProps {
//   title: string;
//   items: any[];
// }

// export default function MasterGrid({ title, items }: MasterGridProps) {
//   if (!items?.length) return null;

//   return (
//     <div className="bg-white rounded-3xl border shadow-sm p-6">
//       <h3 className="text-xl font-semibold leading-tight mb-5">{title}</h3>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
//         {items.map((tech: any) => (
//           <div
//             key={tech._id}
//             className="
//               flex
//               items-center
//               gap-2
//               min-w-0
//               rounded-xl
//               border
//               bg-white
//               px-3
//               py-2.5
//               shadow-sm
//               transition-all
//               duration-200
//               hover:shadow-md
//               hover:border-orange-300
//             "
//             style={{
//               borderColor: tech.color || "#e5e7eb",
//             }}
//           >
//             {/* ICON */}
//             {tech.mediaAssetId?.fileUrl && (
//               <div className="w-10 h-10 shrink-0 flex items-center justify-center">
//                 <Image
//                   src={tech.mediaAssetId.fileUrl}
//                   alt={tech.name || "Technology"}
//                   width={24}
//                   height={24}
//                   className="w-9 h-9 object-cover"
//                 />
//               </div>
//             )}

//             {/* TEXT */}
//             <span
//               className="
//                 min-w-0
//                 flex-1
//                 text-[13px]
//                 font-medium
//                 leading-4
//                 text-slate-800
//                 whitespace-normal
//               "
//             >
//               {tech.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import Image from "next/image";

interface MasterGridProps {
  title: string;
  items: any[];
  compact?: boolean;
}

export default function MasterGrid({
  title,
  items,
  compact = false,
}: MasterGridProps) {
  if (!items?.length) return null;

  return (
    <div
      className={`
        rounded-3xl
        border
        border-slate-200/80
        bg-white
        shadow-sm
        ${compact ? "p-5" : "p-6"}
      `}
    >
      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <h3
          className={`
            font-semibold
            leading-tight
            text-slate-900
            ${compact ? "text-lg" : "text-xl"}
          `}
        >
          {title}
        </h3>

        <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-500">
          {items.length}
        </span>
      </div>

      {/* ITEMS */}
      <div
        className={`
          grid
          gap-3
          ${
            // compact
            //   ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
            //   : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            compact
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
              : ":grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }
        `}
      >
        {items.map((item: any, index: number) => {
          const name = item?.name || item?.title || "Item";
          const color = item?.color || "#e5e7eb";
          const icon = item?.mediaAssetId?.fileUrl;

          return (
            <div
              key={item?._id || `${name}-${index}`}
              // className="
              //   group
              //   flex
              //   min-w-0
              //   items-center
              //   gap-2.5
              //   rounded-xl
              //   border
              //   bg-white
              //   px-3
              //   py-3
              //   shadow-sm
              //   transition-all
              //   duration-200
              //   hover:-translate-y-0.5
              //   hover:shadow-md
              // "
              className="
  group
  flex
  w-full
  min-w-0
  items-center
  gap-2.5
  rounded-xl
  border
  bg-white
  px-3
  py-3
  shadow-sm
  transition-all
  duration-200
  hover:-translate-y-0.5
  hover:shadow-md
  overflow-hidden
"
              style={{
                borderColor: color,
              }}
            >
              {/* ICON */}
              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-slate-50
                "
              >
                {icon ? (
                  <Image
                    src={icon}
                    alt={name}
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                ) : (
                  <span className="text-sm">🛠️</span>
                )}
              </div>

              {/* NAME */}
              {/* <span
                className="
                  min-w-0
                  flex-1
                  text-[13px]
                  font-medium
                  leading-4
                  text-slate-800
                "
              > */}
              <span
                className="
    min-w-0
    flex-1
    text-[13px]
    font-medium
    leading-4
    text-slate-800
    whitespace-normal
  "
              >
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}