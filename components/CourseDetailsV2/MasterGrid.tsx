import Image from "next/image";
interface MasterGridProps {
  title: string;
  items: any[];
}

// export default function TechnologyGrid({ technologies }: TechnologyGridProps) {
export default function MasterGrid({ title, items }: MasterGridProps) {
  if (!items?.length) return null;

  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-5">{title}</h3>

      {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> */}
      {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"> */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3"> */}
      {/* <div className=" flex flex-wrap gap-3"> */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {items.map((tech: any) => (
          //           <div
          //             key={tech._id}
          //             className="
          // relative
          // group
          // bg-white
          // border
          // rounded-xl
          // p-4
          // shadow-sm
          // hover:shadow-md
          // transition-all
          // "
          //             style={{
          //               borderColor: tech.color || "#e5e7eb",
          //             }}
          //           >
          //             <div className=" flex justify-center">
          //               <div
          //                 className="w-12 h-12 rounded-2xl flex items-center justify-center"
          //                 style={{
          //                   backgroundColor: tech.color ? `${tech.color}15` : "#f5f5f5",
          //                 }}
          //               >
          //                 {tech.icon && (
          //                   <img
          //                     src={tech.icon}
          //                     alt={tech.name}
          //                     className="w-7 h-7 object-contain"
          //                   />
          //                 )}
          //               </div>
          //             </div>

          //             <div className="mt-2 text-center">
          //               <h4 className="font-semibold">{tech.name}</h4>

          //               <span
          //                 className="inline-block mt-2 text-xs px-2 py-1 rounded-full"
          //                 style={{
          //                   backgroundColor: tech.color ? `${tech.color}15` : "#f3f4f6",
          //                   color: tech.color || "#6b7280",
          //                 }}
          //               >
          //                 {tech.category}
          //               </span>
          //             </div>
          //             <div
          //               className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
          //               style={{
          //                 backgroundColor: tech.color,
          //               }}
          //             />
          //           </div>

          <div
            key={tech._id}
            className="
      inline-flex
      items-center
      gap-2
      px-4
      py-3
      rounded-xl
      border
      bg-white
      shadow-sm
      hover:shadow-md
      transition-all
      "
            style={{
              borderColor: tech.color || "#e5e7eb",
            }}
          >
            {/* {tech.icon && (
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-8 h-8 object-contain"
                  />
                )} */}
            {tech.mediaAssetId?.fileUrl && (
              <Image
                src={tech.mediaAssetId.fileUrl}
                alt={tech.name}
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
            )}

            <span className="font-medium text-sm">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
