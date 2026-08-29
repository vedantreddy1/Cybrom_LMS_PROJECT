// "use client";

// import { Control, Controller, useWatch } from "react-hook-form";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent } from "@/components/ui/card";

// // ---------- Types ----------
// type TypeSlug = {
//   title: string;
//   slug: string;
//   urlslug?: string;
// };

// type ShorttermProgram = {
//   title: string;
//   slug: string;
//   urlslug: string;
//   description?: string;
// };

// type Subprogram = {
//   title: string;
//   slug: string;
//   types: TypeSlug[];
//   shorttermprograms: ShorttermProgram[];
// };

// type Program = {
//   slug: string;
//   title: string;
//   subprograms: Subprogram[];
// };

// // ---------- Props ----------
// type Props = {
//   control: Control<any>;
//   programs: Program[];
// };

// export default function DynamicProgramSelector({ control, programs }: Props) {
//   // Watch form values
//   const selectedPage = useWatch({ control, name: "page" });
//   const selectedProgram = useWatch({ control, name: "program" });
//   const selectedSubprogram = useWatch({ control, name: "subprogram" });

//   // Find selected program/subprogram
//   const programData = programs.find((p) => p.slug === selectedProgram);
//   const subprogramData = programData?.subprograms.find(
//     (sp) => sp.slug === selectedSubprogram
//   );

//   // Aggregate all shortterm programs across all programs
//   const allShortterms: ShorttermProgram[] = programs.flatMap(
//     (p) => p.shorttermprograms || []
//   );

//   return (
//     <Card className="p-6 rounded-2xl shadow-md">
//       <CardContent className="flex flex-wrap gap-6">
//         {/* Page Dropdown */}
//         <div className="w-50">
//           <Label>Select Page</Label>
//           <Controller
//             control={control}
//             name="page"
//             render={({ field }) => (
//               <Select value={field.value} onValueChange={field.onChange}>
//                 <SelectTrigger className="max-w-[200px] truncate">
//                   <SelectValue placeholder="Select Page" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="first">First Page</SelectItem>
//                   <SelectItem value="second">Second Page</SelectItem>
//                   <SelectItem value="third">Third Page</SelectItem>
//                   <SelectItem value="home">Home Page</SelectItem>
//                   <SelectItem value="other">Other</SelectItem> {/* ✅ New Option */}
//                 </SelectContent>
//               </Select>
//             )}
//           />
//         </div>

//         {/* Program Dropdown */}
//         {(selectedPage === "first" ||
//           selectedPage === "second" ||
//           selectedPage === "third") && (
//           <div className="w-50">
//             <Label>Select Program</Label>
//             <Controller
//               control={control}
//               name="program"
//               render={({ field }) => (
//                 <Select value={field.value} onValueChange={field.onChange}>
//                   <SelectTrigger className="max-w-[200px] truncate">
//                     <SelectValue placeholder="Select Program" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {programs.map((program) => (
//                       <SelectItem
//                         key={program.slug}
//                         value={program.slug}
//                         className="truncate max-w-[250px]"
//                       >
//                         {program.title}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               )}
//             />
//           </div>
//         )}

//         {/* Subprogram Dropdown */}
//         {(selectedPage === "second" || selectedPage === "third") &&
//           programData && (
//             <div className="w-50">
//               <Label>Select Subprogram</Label>
//               <Controller
//                 control={control}
//                 name="subprogram"
//                 render={({ field }) => (
//                   <Select value={field.value} onValueChange={field.onChange}>
//                     <SelectTrigger className="max-w-[200px] truncate">
//                       <SelectValue placeholder="Select Subprogram" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {programData.subprograms.map((sub) => (
//                         <SelectItem
//                           key={sub.slug}
//                           value={sub.slug}
//                           className="truncate max-w-[250px]"
//                         >
//                           {sub.title}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 )}
//               />
//             </div>
//           )}

//         {/* Type Dropdown */}
//         {selectedPage === "third" && subprogramData && (
//           <div className="w-50">
//             <Label>Select Type</Label>
//             <Controller
//               control={control}
//               name="type"
//               render={({ field }) => (
//                 <Select value={field.value} onValueChange={field.onChange}>
//                   <SelectTrigger className="max-w-[200px] truncate">
//                     <SelectValue placeholder="Select Type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {subprogramData.types.map((t) => (
//                       <SelectItem
//                         key={t.slug}
//                         value={t.slug}
//                         className="truncate max-w-[250px]"
//                       >
//                         {t.title}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               )}
//             />
//           </div>
//         )}

//         {/* Shortterm Dropdown */}
//         {selectedPage === "other" ? (
//           <div className="w-50">
//             <Label>Select Shortterm</Label>
//             <Controller
//               control={control}
//               name="shortterm"
//               render={({ field }) => (
//                 <Select value={field.value} onValueChange={field.onChange}>
//                   <SelectTrigger className="max-w-[200px] truncate">
//                     <SelectValue placeholder="Select Shortterm" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {(selectedPage === "other" ? allShortterms : subprogramData!.shorttermprograms).map(
//                       (short) => (
//                         <SelectItem
//                           key={short.slug}
//                           value={short.slug}
//                           className="truncate max-w-[250px]"
//                         >
//                           {short.title}
//                         </SelectItem>
//                       )
//                     )}
//                   </SelectContent>
//                 </Select>
//               )}
//             />
//           </div>
//         ) : null}
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import { Control, Controller, useWatch } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

// ---------- Types ----------
type TypeSlug = {
  title: string;
  slug: string;
  urlslug?: string;
};

type ShorttermProgram = {
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
};

type Subprogram = {
  title: string;
  slug: string;
  types: TypeSlug[];
  shorttermprograms: ShorttermProgram[];
};

type Program = {
  slug: string;
  title: string;
  subprograms: Subprogram[];
};

// ---------- Props ----------
type Props = {
  control: Control<any>;
  programs: Program[];
};

export default function DynamicProgramSelector({ control, programs }: Props) {
  // Watch form values
  const selectedPage = useWatch({
    control,
    name: "page",
  });

  const selectedProgram = useWatch({
    control,
    name: "program",
  });

  const selectedSubprogram = useWatch({
    control,
    name: "subprogram",
  });

  // Find selected program
  const programData = programs.find((p) => p.slug === selectedProgram);

  // Find selected subprogram
  const subprogramData = programData?.subprograms.find(
    (sp) => sp.slug === selectedSubprogram,
  );

  return (
    <Card className="rounded-2xl p-6 shadow-md">
      <CardContent className="flex flex-wrap gap-6">
        {/* ============================= */}
        {/* Page Dropdown */}
        {/* ============================= */}

        <div className="w-50">
          <Label>Select Page</Label>

          <Controller
            control={control}
            name="page"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="max-w-[200px] truncate">
                  <SelectValue placeholder="Select Page" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="first">First Page</SelectItem>

                  <SelectItem value="second">Second Page</SelectItem>

                  <SelectItem value="third">Third Page</SelectItem>

                  <SelectItem value="home">Home Page</SelectItem>

                  <SelectItem value="other">Short-Term Program</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        {/* ============================= */}
        {/* Program Dropdown */}
        {/* ============================= */}

        {(selectedPage === "first" ||
          selectedPage === "second" ||
          selectedPage === "third" ||
          selectedPage === "other") && (
          <div className="w-50">
            <Label>Select Program</Label>

            <Controller
              control={control}
              name="program"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="max-w-[200px] truncate">
                    <SelectValue placeholder="Select Program" />
                  </SelectTrigger>

                  <SelectContent>
                    {programs.map((program) => (
                      <SelectItem
                        key={program.slug}
                        value={program.slug}
                        className="max-w-[250px] truncate"
                      >
                        {program.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        )}

        {/* ============================= */}
        {/* Subprogram Dropdown */}
        {/* ============================= */}

        {(selectedPage === "second" ||
          selectedPage === "third" ||
          selectedPage === "other") &&
          programData &&
          programData.subprograms.length > 0 && (
            <div className="w-50">
              <Label>Select Subprogram</Label>

              <Controller
                control={control}
                name="subprogram"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="max-w-[200px] truncate">
                      <SelectValue placeholder="Select Subprogram" />
                    </SelectTrigger>

                    <SelectContent>
                      {programData.subprograms.map((sub) => (
                        <SelectItem
                          key={sub.slug}
                          value={sub.slug}
                          className="max-w-[250px] truncate"
                        >
                          {sub.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}

        {/* ============================= */}
        {/* Type Dropdown */}
        {/* ============================= */}

        {selectedPage === "third" &&
          subprogramData &&
          subprogramData.types.length > 0 && (
            <div className="w-50">
              <Label>Select Type</Label>

              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="max-w-[200px] truncate">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>

                    <SelectContent>
                      {subprogramData.types.map((t) => (
                        <SelectItem
                          key={t.slug}
                          value={t.slug}
                          className="max-w-[250px] truncate"
                        >
                          {t.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}

        {/* ============================= */}
        {/* Short-Term Program Dropdown */}
        {/* ============================= */}

        {selectedPage === "other" &&
          subprogramData &&
          subprogramData.shorttermprograms?.length > 0 && (
            <div className="w-50">
              <Label>Select Short-Term Program</Label>

              <Controller
                control={control}
                name="shortterm"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="max-w-[200px] truncate">
                      <SelectValue placeholder="Select Short-Term Program" />
                    </SelectTrigger>

                    <SelectContent>
                      {subprogramData.shorttermprograms.map((short) => (
                        <SelectItem
                          key={short.slug}
                          value={short.slug}
                          className="max-w-[250px] truncate"
                        >
                          {short.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}
      </CardContent>
    </Card>
  );
}