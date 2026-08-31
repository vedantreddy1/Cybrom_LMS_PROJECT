// // // "use client";

// // // import { Control, Controller, useWatch } from "react-hook-form";
// // // import {
// // //   Select,
// // //   SelectContent,
// // //   SelectItem,
// // //   SelectTrigger,
// // //   SelectValue,
// // // } from "@/components/ui/select";
// // // import { Label } from "@/components/ui/label";
// // // import { Card, CardContent } from "@/components/ui/card";

// // // // ---------- Types ----------
// // // type TypeSlug = {
// // //   title: string;
// // //   slug: string;
// // //   urlslug: string;
// // // };

// // // type ShorttermProgram = {
// // //   title: string;
// // //   slug: string;
// // //   urlslug: string;
// // //   description?: string;
// // // };

// // // type Subprogram = {
// // //   title: string;
// // //   slug: string;
// // //   types: TypeSlug[];
// // //   shorttermprograms: ShorttermProgram[]; // ✅ NEW
// // // };

// // // type Program = {
// // //   slug: string;
// // //   title: string;
// // //   subprograms: Subprogram[];
// // // };

// // // // ---------- Props ----------
// // // type Props = {
// // //   control: Control<any>;
// // //   programs: Program[];
// // // };

// // // export default function DynamicProgramCourse({ control, programs }: Props) {
// // //   // Watch form values
// // //   const selectedProgram = useWatch({ control, name: "program" });
// // //   const selectedSubprogram = useWatch({ control, name: "subprogram" });

// // //   // Find selected program/subprogram
// // //   const programData = programs.find((p) => p.slug === selectedProgram);
// // //   const subprogramData = programData?.subprograms.find(
// // //     (sp) => sp.slug === selectedSubprogram
// // //   );

// // //   return (
// // //     <Card className="p-6 rounded-2xl shadow-md">
// // //       <CardContent className="flex flex-wrap gap-6">
// // //         {/* Program Dropdown */}
// // //         <div className="w-50">
// // //           <Label>Select Program</Label>
// // //           <Controller
// // //             control={control}
// // //             name="program"
// // //             render={({ field }) => (
// // //               <Select value={field.value} onValueChange={field.onChange}>
// // //                 <SelectTrigger className="max-w-[200px] truncate">
// // //                   <SelectValue placeholder="Select Program" />
// // //                 </SelectTrigger>
// // //                 <SelectContent>
// // //                   {programs.map((program) => (
// // //                     <SelectItem
// // //                       key={program.slug}
// // //                       value={program.slug}
// // //                       className="truncate max-w-[250px]"
// // //                     >
// // //                       {program.title}
// // //                     </SelectItem>
// // //                   ))}
// // //                 </SelectContent>
// // //               </Select>
// // //             )}
// // //           />
// // //         </div>

// // //         {/* Subprogram Dropdown */}
// // //         {programData && programData.subprograms.length > 0 && (
// // //           <div className="w-50">
// // //             <Label>Select Subprogram</Label>
// // //             <Controller
// // //               control={control}
// // //               name="subprogram"
// // //               render={({ field }) => (
// // //                 <Select value={field.value} onValueChange={field.onChange}>
// // //                   <SelectTrigger className="max-w-[200px] truncate">
// // //                     <SelectValue placeholder="Select Subprogram" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     {programData.subprograms.map((sub) => (
// // //                       <SelectItem
// // //                         key={sub.slug}
// // //                         value={sub.slug}
// // //                         className="truncate max-w-[250px]"
// // //                       >
// // //                         {sub.title}
// // //                       </SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               )}
// // //             />
// // //           </div>
// // //         )}

// // //         {/* Type Dropdown */}
// // //         {subprogramData && subprogramData.types.length > 0 && (
// // //           <div className="w-50">
// // //             <Label>Select Type</Label>
// // //             <Controller
// // //               control={control}
// // //               name="type"
// // //               render={({ field }) => (
// // //                 <Select value={field.value} onValueChange={field.onChange}>
// // //                   <SelectTrigger className="max-w-[200px] truncate">
// // //                     <SelectValue placeholder="Select Type" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     {subprogramData.types.map((t) => (
// // //                       <SelectItem
// // //                         key={t.slug}
// // //                         value={t.urlslug}
// // //                         className="truncate max-w-[250px]"
// // //                       >
// // //                         {t.title}
// // //                       </SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               )}
// // //             />
// // //           </div>
// // //         )}

// // //       </CardContent>
// // //     </Card>
// // //   );
// // // }

// // "use client";

// // import { Control, Controller, useWatch } from "react-hook-form";
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";
// // import { Label } from "@/components/ui/label";
// // import { Card, CardContent } from "@/components/ui/card";

// // // ---------- Types ----------
// // type TypeSlug = {
// //   title: string;
// //   slug: string;
// //   urlslug: string;
// // };

// // type ShorttermProgram = {
// //   title: string;
// //   slug: string;
// //   urlslug: string;
// //   description?: string;
// // };

// // type Subprogram = {
// //   title: string;
// //   slug: string;
// //   types: TypeSlug[];
// //   shorttermprograms: ShorttermProgram[];
// // };

// // type Program = {
// //   slug: string;
// //   title: string;
// //   subprograms: Subprogram[];
// // };

// // // ---------- Props ----------
// // type Props = {
// //   control: Control<any>;
// //   programs: Program[];
// // };

// // export default function DynamicProgramCourse({ control, programs }: Props) {
// //   // Watch form values
// //   const selectedProgram = useWatch({
// //     control,
// //     name: "program",
// //   });

// //   const selectedSubprogram = useWatch({
// //     control,
// //     name: "subprogram",
// //   });

// //   // Find selected program
// //   const programData = programs.find((p) => p.slug === selectedProgram);

// //   // Find selected subprogram
// //   const subprogramData = programData?.subprograms.find(
// //     (sp) => sp.slug === selectedSubprogram,
// //   );

// //   return (
// //     <Card className="p-6 rounded-2xl shadow-md">
// //       <CardContent className="flex flex-wrap gap-6">
// //         {/* ================= PROGRAM ================= */}
// //         <div className="w-50">
// //           <Label>Select Program</Label>

// //           <Controller
// //             control={control}
// //             name="program"
// //             render={({ field }) => (
// //               <Select value={field.value || ""} onValueChange={field.onChange}>
// //                 <SelectTrigger className="max-w-[200px] truncate">
// //                   <SelectValue placeholder="Select Program" />
// //                 </SelectTrigger>

// //                 <SelectContent>
// //                   {programs.map((program) => (
// //                     <SelectItem
// //                       key={program.slug}
// //                       value={program.slug}
// //                       className="truncate max-w-[250px]"
// //                     >
// //                       {program.title}
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             )}
// //           />
// //         </div>

// //         {/* ================= SUBPROGRAM ================= */}
// //         {programData && programData.subprograms?.length > 0 && (
// //           <div className="w-50">
// //             <Label>Select Subprogram</Label>

// //             <Controller
// //               control={control}
// //               name="subprogram"
// //               render={({ field }) => (
// //                 <Select
// //                   value={field.value || ""}
// //                   onValueChange={field.onChange}
// //                 >
// //                   <SelectTrigger className="max-w-[200px] truncate">
// //                     <SelectValue placeholder="Select Subprogram" />
// //                   </SelectTrigger>

// //                   <SelectContent>
// //                     {programData.subprograms.map((sub) => (
// //                       <SelectItem
// //                         key={sub.slug}
// //                         value={sub.slug}
// //                         className="truncate max-w-[250px]"
// //                       >
// //                         {sub.title}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               )}
// //             />
// //           </div>
// //         )}

// //         {/* ================= SHORT PROGRAM ================= */}
// //         {subprogramData && subprogramData.shorttermprograms?.length > 0 && (
// //           <div className="w-50">
// //             <Label>Select Short Program</Label>

// //             <Controller
// //               control={control}
// //               name="shorttermprogram"
// //               render={({ field }) => (
// //                 <Select
// //                   value={field.value || ""}
// //                   onValueChange={field.onChange}
// //                 >
// //                   <SelectTrigger className="max-w-[200px] truncate">
// //                     <SelectValue placeholder="Select Short Program" />
// //                   </SelectTrigger>

// //                   <SelectContent>
// //                     {subprogramData.shorttermprograms.map((shortProgram) => (
// //                       <SelectItem
// //                         key={shortProgram.slug}
// //                         value={shortProgram.urlslug}
// //                         className="truncate max-w-[250px]"
// //                       >
// //                         {shortProgram.title}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               )}
// //             />
// //           </div>
// //         )}

// //         {/* ================= TYPE ================= */}
// //         {subprogramData && subprogramData.types?.length > 0 && (
// //           <div className="w-50">
// //             <Label>Select Type</Label>

// //             <Controller
// //               control={control}
// //               name="type"
// //               render={({ field }) => (
// //                 <Select
// //                   value={field.value || ""}
// //                   onValueChange={field.onChange}
// //                 >
// //                   <SelectTrigger className="max-w-[200px] truncate">
// //                     <SelectValue placeholder="Select Type" />
// //                   </SelectTrigger>

// //                   <SelectContent>
// //                     {subprogramData.types.map((t) => (
// //                       <SelectItem
// //                         key={t.slug}
// //                         value={t.urlslug}
// //                         className="truncate max-w-[250px]"
// //                       >
// //                         {t.title}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               )}
// //             />
// //           </div>
// //         )}
// //       </CardContent>
// //     </Card>
// //   );
// // }
// "use client";

// import { Control, Controller, useWatch } from "react-hook-form";
// import { useState, useEffect } from "react";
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
//   urlslug: string;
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

// export default function DynamicProgramCourse({ control, programs }: Props) {
//   // -----------------------------
//   // Watch selected values
//   // -----------------------------
//   const selectedProgram = useWatch({
//     control,
//     name: "program",
//   });

//   const selectedSubprogram = useWatch({
//     control,
//     name: "subprogram",
//   });

//   // -----------------------------
//   // Holder selection
//   // "type" OR "shorttermprogram"
//   // -----------------------------
//   const [selectionType, setSelectionType] = useState<
//     "type" | "shorttermprogram" | ""
//   >("");

//   // -----------------------------
//   // Find selected program
//   // -----------------------------
//   const programData = programs.find((p) => p.slug === selectedProgram);

//   // -----------------------------
//   // Find selected subprogram
//   // -----------------------------
//   const subprogramData = programData?.subprograms.find(
//     (sp) => sp.slug === selectedSubprogram,
//   );

//   // -----------------------------
//   // Reset holder when
//   // subprogram changes
//   // -----------------------------
//   useEffect(() => {
//     setSelectionType("");
//   }, [selectedSubprogram]);

//   return (
//     <Card className="p-6 rounded-2xl shadow-md">
//       <CardContent className="flex flex-wrap gap-6">
//         {/* ================================================= */}
//         {/* PROGRAM */}
//         {/* ================================================= */}

//         <div className="w-50">
//           <Label>Select Program</Label>

//           <Controller
//             control={control}
//             name="program"
//             render={({ field }) => (
//               <Select
//                 value={field.value || ""}
//                 onValueChange={(value) => {
//                   field.onChange(value);
//                 }}
//               >
//                 <SelectTrigger className="max-w-[200px] truncate">
//                   <SelectValue placeholder="Select Program" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {programs.map((program) => (
//                     <SelectItem
//                       key={program.slug}
//                       value={program.slug}
//                       className="truncate max-w-[250px]"
//                     >
//                       {program.title}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             )}
//           />
//         </div>

//         {/* ================================================= */}
//         {/* SUBPROGRAM */}
//         {/* ================================================= */}

//         {programData?.subprograms?.length > 0 && (
//           <div className="w-50">
//             <Label>Select Subprogram</Label>

//             <Controller
//               control={control}
//               name="subprogram"
//               render={({ field }) => (
//                 <Select
//                   value={field.value || ""}
//                   onValueChange={(value) => {
//                     field.onChange(value);
//                   }}
//                 >
//                   <SelectTrigger className="max-w-[200px] truncate">
//                     <SelectValue placeholder="Select Subprogram" />
//                   </SelectTrigger>

//                   <SelectContent>
//                     {programData.subprograms.map((sub) => (
//                       <SelectItem
//                         key={sub.slug}
//                         value={sub.slug}
//                         className="truncate max-w-[250px]"
//                       >
//                         {sub.title}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               )}
//             />
//           </div>
//         )}

//         {/* ================================================= */}
//         {/* TYPE / SHORT TERM HOLDER */}
//         {/* ================================================= */}

//         {subprogramData && (
//           <div className="w-50">
//             <Label>Select Category</Label>

//             <Select
//               value={selectionType}
//               onValueChange={(value) => {
//                 setSelectionType(value as "type" | "shorttermprogram");
//               }}
//             >
//               <SelectTrigger className="max-w-[200px] truncate">
//                 <SelectValue placeholder="Select Type / Short Program" />
//               </SelectTrigger>

//               <SelectContent>
//                 {/* TYPE OPTION */}
//                 <SelectItem value="type">Type</SelectItem>

//                 {/* SHORT TERM OPTION */}
//                 <SelectItem value="shorttermprogram">
//                   Short Term Program
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//         )}

//         {/* ================================================= */}
//         {/* ACTUAL TYPE OPTIONS */}
//         {/* ================================================= */}

//         {subprogramData &&
//           selectionType === "type" &&
//           subprogramData.types?.length > 0 && (
//             <div className="w-50">
//               <Label>Select Type</Label>

//               <Controller
//                 control={control}
//                 name="type"
//                 render={({ field }) => (
//                   <Select
//                     value={field.value || ""}
//                     onValueChange={field.onChange}
//                   >
//                     <SelectTrigger className="max-w-[200px] truncate">
//                       <SelectValue placeholder="Select Type" />
//                     </SelectTrigger>

//                     <SelectContent>
//                       {subprogramData.types.map((t) => (
//                         <SelectItem
//                           key={t.slug}
//                           value={t.urlslug}
//                           className="truncate max-w-[250px]"
//                         >
//                           {t.title}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 )}
//               />
//             </div>
//           )}

//         {/* ================================================= */}
//         {/* ACTUAL SHORT TERM PROGRAM OPTIONS */}
//         {/* ================================================= */}

//         {subprogramData &&
//           selectionType === "shorttermprogram" &&
//           subprogramData.shorttermprograms?.length > 0 && (
//             <div className="w-50">
//               <Label>Select Short Program</Label>

//               <Controller
//                 control={control}
//                 name="shorttermprogram"
//                 render={({ field }) => (
//                   <Select
//                     value={field.value || ""}
//                     onValueChange={field.onChange}
//                   >
//                     <SelectTrigger className="max-w-[200px] truncate">
//                       <SelectValue placeholder="Select Short Program" />
//                     </SelectTrigger>

//                     <SelectContent>
//                       {subprogramData.shorttermprograms.map((shortProgram) => (
//                         <SelectItem
//                           key={shortProgram.slug}
//                           value={shortProgram.urlslug}
//                           className="truncate max-w-[250px]"
//                         >
//                           {shortProgram.title}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 )}
//               />
//             </div>
//           )}

//         {/* ================================================= */}
//         {/* NO TYPE OPTIONS */}
//         {/* ================================================= */}

//         {subprogramData &&
//           selectionType === "type" &&
//           (!subprogramData.types || subprogramData.types.length === 0) && (
//             <div className="text-sm text-gray-500 self-end pb-2">
//               No types available for this subprogram.
//             </div>
//           )}

//         {/* ================================================= */}
//         {/* NO SHORT TERM OPTIONS */}
//         {/* ================================================= */}

//         {subprogramData &&
//           selectionType === "shorttermprogram" &&
//           (!subprogramData.shorttermprograms ||
//             subprogramData.shorttermprograms.length === 0) && (
//             <div className="text-sm text-gray-500 self-end pb-2">
//               No short term programs available for this subprogram.
//             </div>
//           )}
//       </CardContent>
//     </Card>
//   );
// }


"use client";

import { useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import type { Control } from "react-hook-form";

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
  urlslug: string;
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

type Props = {
  control: Control<any>;
  programs: Program[];
};

type SelectionType = "type" | "shorttermprogram" | "";

export default function DynamicProgramCourse({ control, programs }: Props) {
  const selectedProgram = useWatch({
    control,
    name: "program",
  });

  const selectedSubprogram = useWatch({
    control,
    name: "subprogram",
  });

  const [selectionType, setSelectionType] = useState<SelectionType>("");

  // Find selected program.
  const programData = programs.find(
    (program) => program.slug === selectedProgram,
  );

  // Find selected subprogram.
  const subprogramData = programData?.subprograms.find(
    (subprogram) => subprogram.slug === selectedSubprogram,
  );

  // Reset the category immediately when the subprogram changes.
  // This avoids the extra render caused by useEffect + setState.
  const handleSubprogramChange = (
    value: string,
    onChange: (value: string) => void,
  ) => {
    onChange(value);
    setSelectionType("");
  };
const subprograms = programData?.subprograms ?? [];
  return (
    <Card className="rounded-2xl p-6 shadow-md">
      <CardContent className="flex flex-wrap gap-6">
        {/* ================= PROGRAM ================= */}
        <div className="w-full sm:w-50">
          <Label htmlFor="program-select">Select Program</Label>

          <Controller
            control={control}
            name="program"
            render={({ field }) => (
              <Select value={field.value || ""} onValueChange={field.onChange}>
                <SelectTrigger
                  id="program-select"
                  className="max-w-[200px] truncate"
                >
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

        {/* ================= SUBPROGRAM ================= */}
        {programData && subprograms?.length > 0 && (
          <div className="w-full sm:w-50">
            <Label htmlFor="subprogram-select">Select Subprogram</Label>

            <Controller
              control={control}
              name="subprogram"
              render={({ field }) => (
                <Select
                  value={field.value || ""}
                  onValueChange={(value) =>
                    handleSubprogramChange(value, field.onChange)
                  }
                >
                  <SelectTrigger
                    id="subprogram-select"
                    className="max-w-[200px] truncate"
                  >
                    <SelectValue placeholder="Select Subprogram" />
                  </SelectTrigger>

                  <SelectContent>
                    {programData &&
                      subprograms.map((subprogram) => (
                        <SelectItem
                          key={subprogram.slug}
                          value={subprogram.slug}
                          className="max-w-[250px] truncate"
                        >
                          {subprogram.title}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        )}

        {/* ================= TYPE / SHORT TERM HOLDER ================= */}
        {subprogramData && (
          <div className="w-full sm:w-50">
            <Label htmlFor="category-select">Select Category</Label>

            <Select
              value={selectionType}
              onValueChange={(value) =>
                setSelectionType(value as SelectionType)
              }
            >
              <SelectTrigger
                id="category-select"
                className="max-w-[200px] truncate"
              >
                <SelectValue placeholder="Select Type / Short Program" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="type">Type</SelectItem>
                <SelectItem value="shorttermprogram">
                  Short Term Program
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* ================= ACTUAL TYPE OPTIONS ================= */}
        {subprogramData &&
          selectionType === "type" &&
          subprogramData.types?.length > 0 && (
            <div className="w-full sm:w-50">
              <Label htmlFor="type-select">Select Type</Label>

              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select
                    value={field.value || ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="type-select"
                      className="max-w-[200px] truncate"
                    >
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>

                    <SelectContent>
                      {subprogramData.types.map((type) => (
                        <SelectItem
                          key={type.slug}
                          value={type.urlslug}
                          className="max-w-[250px] truncate"
                        >
                          {type.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}

        {/* ================= ACTUAL SHORT TERM PROGRAM OPTIONS ================= */}
        {subprogramData &&
          selectionType === "shorttermprogram" &&
          subprogramData.shorttermprograms?.length > 0 && (
            <div className="w-full sm:w-50">
              <Label htmlFor="shorttermprogram-select">
                Select Short Program
              </Label>

              <Controller
                control={control}
                name="shorttermprogram"
                render={({ field }) => (
                  <Select
                    value={field.value || ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="shorttermprogram-select"
                      className="max-w-[200px] truncate"
                    >
                      <SelectValue placeholder="Select Short Program" />
                    </SelectTrigger>

                    <SelectContent>
                      {subprogramData.shorttermprograms.map((shortProgram) => (
                        <SelectItem
                          key={shortProgram.slug}
                          value={shortProgram.urlslug}
                          className="max-w-[250px] truncate"
                        >
                          {shortProgram.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}

        {/* ================= NO TYPE OPTIONS ================= */}
        {subprogramData &&
          selectionType === "type" &&
          !subprogramData.types?.length && (
            <div className="self-end pb-2 text-sm text-muted-foreground">
              No types available for this subprogram.
            </div>
          )}

        {/* ================= NO SHORT TERM OPTIONS ================= */}
        {subprogramData &&
          selectionType === "shorttermprogram" &&
          !subprogramData.shorttermprograms?.length && (
            <div className="self-end pb-2 text-sm text-muted-foreground">
              No short term programs available for this subprogram.
            </div>
          )}
      </CardContent>
    </Card>
  );
}
