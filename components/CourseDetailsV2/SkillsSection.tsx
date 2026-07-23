// interface SkillsSectionProps {
//   skills: any[];
// }

// export default function SkillsSection({ skills }: SkillsSectionProps) {
//   if (!skills?.length) return null;

//   return (
//     <div className="bg-white rounded-3xl border shadow-sm p-6">
//       <h3 className="text-xl font-semibold mb-5">Skills You'll Master</h3>

//       <div className="flex flex-wrap gap-3">
//         {skills.map((skill) => (
//           <div
//             key={skill._id}
//             className="
//               px-4 py-2
//               rounded-full
//               border
//               text-sm
//               font-medium
//               transition-all
//               hover:scale-105
//             "
//             style={{
//               borderColor: skill.color || "#f97316",
//               backgroundColor: skill.color ? `${skill.color}15` : "#fff7ed",
//               color: skill.color || "#ea580c",
//             }}
//           >
//             {skill.name}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

interface SkillsSectionProps {
  technologies: any[];
}

export default function SkillsSection({ technologies }: SkillsSectionProps) {
  if (!technologies?.length) return null;

  return (
    // <div className="grid grid-cols-3 gap-3">
    //   {technologies.map((tech) => (
    //     <div
    //       key={tech._id}
    //       className="
    //     bg-white
    //     border
    //     rounded-2xl
    //     p-3
    //     flex
    //     flex-col
    //     items-center
    //     justify-center
    //     text-center
    //     hover:shadow-md
    //     transition-all
    //   "
    //     >
    //       <img
    //         src={tech.icon}
    //         alt={tech.name}
    //         className="w-10 h-10 object-contain"
    //       />

    //       <p className="mt-2 text-xs font-medium line-clamp-2">{tech.name}</p>
    //     </div>
    //   ))}
    // </div>
    // <div className="bg-white rounded-3xl shadow-sm border p-6">
    <div
      className="
rounded-3xl
p-6
bg-gradient-to-b
from-[#0E1845]
to-[#101B3D]
border
border-white/10
shadow-xl
text-white
"
    >
      <h3 className="text-xl font-semibold mb-5 text-white">
        Skills You'll Gain
      </h3>

      <div className="grid grid-cols-3 gap-3">
        {technologies.map((tech) => (
          <div
            key={tech._id}
            //     className="
            //   flex flex-col items-center
            //   justify-center
            //   p-3
            //   border
            //   rounded-2xl
            //   bg-white
            //   hover:shadow-md
            //   transition-all
            // "
            className="
flex flex-col items-center
justify-center
p-3
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur
hover:bg-white/10
transition-all
"
          >
            <img
              src={tech.mediaAssetId?.fileUrl}
              alt={tech.name}
              className="w-10 h-10 object-contain"
            />

            {/* <span className="mt-2 text-xs font-medium text-center"> */}
            <span className="mt-2 text-xs font-medium text-center text-white/90">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}