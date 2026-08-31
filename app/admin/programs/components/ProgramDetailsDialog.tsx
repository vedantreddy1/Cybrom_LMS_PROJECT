// "use client";

// import Link from "next/link";
// import type { ReactNode } from "react";
// import type { Program } from "@/types/program";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";

// function Field({ label, children }: { label: string; children: ReactNode }) {
//   return (
//     <div className="space-y-1">
//       <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
//         {label}
//       </p>
//       <div className="text-sm">{children}</div>
//     </div>
//   );
// }

// export function ProgramDetailsDialog({
//   program,
//   onClose,
// }: {
//   program: Program | null;
//   onClose: () => void;
// }) {
//   return (
//     <Dialog open={!!program} onOpenChange={(open) => !open && onClose()}>
//       <DialogContent
//         className="flex max-h-[90vh] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl"
//         showCloseButton
//       >
//         {program ? (
//           <>
//             <DialogHeader className="shrink-0 border-b px-6 py-4 text-left">
//               <DialogTitle className="pr-8 text-xl leading-snug">{program.title}</DialogTitle>
//               <DialogDescription className="text-left text-sm text-muted-foreground">
//                 Slug, description, subprograms (with types), and short-term programs.
//               </DialogDescription>
//             </DialogHeader>

//             <div className="max-h-[min(70vh,calc(90vh-10rem))] overflow-y-auto overscroll-contain px-6">
//               <div className="space-y-5 py-4">
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <Field label="Slug">
//                     <code className="break-all rounded-md bg-muted px-2 py-1 font-mono text-xs">
//                       {program.slug}
//                     </code>
//                   </Field>
//                   <Field label="ID">
//                     <code className="break-all rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
//                       {program._id}
//                     </code>
//                   </Field>
//                 </div>

//                 <Separator />

//                 <Field label="Description">
//                   {program.description ? (
//                     <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
//                       {program.description}
//                     </p>
//                   ) : (
//                     <span className="text-muted-foreground">—</span>
//                   )}
//                 </Field>

//                 <Separator />

//                 <div className="space-y-2">
//                   <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
//                     Subprograms ({program.subprograms?.length ?? 0})
//                   </p>
//                   {!program.subprograms?.length ? (
//                     <p className="text-sm text-muted-foreground">None</p>
//                   ) : (
//                     <ul className="space-y-3">
//                       {program.subprograms.map((sp, i) => (
//                         <li
//                           key={`${sp.slug}-${i}`}
//                           className="rounded-lg border bg-muted/30 p-3 text-sm"
//                         >
//                           <p className="font-medium">{sp.title}</p>
//                           <code className="mt-0.5 block text-xs text-muted-foreground">{sp.slug}</code>
//                           {sp.description ? (
//                             <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground">
//                               {sp.description}
//                             </p>
//                           ) : null}
//                           {sp.types?.length ? (
//                             <div className="mt-3 border-t border-border/60 pt-2">
//                               <p className="mb-1.5 text-[10px] font-semibold uppercase text-muted-foreground">
//                                 Types ({sp.types.length})
//                               </p>
//                               <ul className="space-y-2">
//                                 {sp.types.map((t, ti) => (
//                                   <li
//                                     key={`${t.slug}-${ti}`}
//                                     className="rounded border border-border/80 bg-background/80 px-2 py-1.5 text-xs"
//                                   >
//                                     <span className="font-medium">{t.title}</span>
//                                     <span className="mx-1.5 text-muted-foreground">·</span>
//                                     <code className="text-[11px] text-muted-foreground">{t.slug}</code>
//                                     {t.urlslug ? (
//                                       <span className="mt-0.5 block text-[11px] text-muted-foreground">
//                                         URL: {t.urlslug}
//                                       </span>
//                                     ) : null}
//                                     {t.description ? (
//                                       <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
//                                         {t.description}
//                                       </p>
//                                     ) : null}
//                                   </li>
//                                 ))}
//                               </ul>
//                             </div>
//                           ) : null}
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>

//                 <Separator />

//                 <div className="space-y-2">
//                   <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
//                     Short-term programs ({program.shorttermprograms?.length ?? 0})
//                   </p>
//                   {!program.shorttermprograms?.length ? (
//                     <p className="text-sm text-muted-foreground">None</p>
//                   ) : (
//                     <ul className="space-y-2">
//                       {program.shorttermprograms.map((st, i) => (
//                         <li
//                           key={st._id ?? `${st.slug}-${i}`}
//                           className="rounded-lg border bg-muted/30 p-3 text-sm"
//                         >
//                           <p className="font-medium">{st.title}</p>
//                           <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
//                             <span>
//                               slug: <code>{st.slug}</code>
//                             </span>
//                             <span>
//                               url: <code>{st.urlslug}</code>
//                             </span>
//                           </div>
//                           {st.description ? (
//                             <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed">
//                               {st.description}
//                             </p>
//                           ) : null}
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <DialogFooter className="shrink-0 border-t px-6 py-3">
//               <Button type="button" variant="outline" onClick={onClose}>
//                 Close
//               </Button>
//               <Button type="button" asChild>
//                 <Link href={`/admin/programs/${program.slug}/edit`}>Edit program</Link>
//               </Button>
//             </DialogFooter>
//           </>
//         ) : null}
//       </DialogContent>
//     </Dialog>
//   );
// }


"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Program } from "@/types/program";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="text-sm">{children}</div>
    </div>
  );
}

export function ProgramDetailsDialog({
  program,
  onClose,
}: {
  program: Program | null;
  onClose: () => void;
}) {
  // Short-term programs now belong to each subprogram.
  // Flatten them only for display; no data is mutated.
  const shorttermPrograms =
    program?.subprograms?.flatMap(
      (subprogram) => subprogram.shorttermprograms ?? [],
    ) ?? [];

  return (
    <Dialog
      open={Boolean(program)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="flex max-h-[90vh] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl"
        showCloseButton
      >
        {program ? (
          <>
            <DialogHeader className="shrink-0 border-b px-6 py-4 text-left">
              <DialogTitle className="pr-8 text-xl leading-snug">
                {program.title}
              </DialogTitle>

              <DialogDescription className="text-left text-sm text-muted-foreground">
                Slug, description, subprograms (with types), and short-term
                programs.
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-[min(70vh,calc(90vh-10rem))] overflow-y-auto overscroll-contain px-6">
              <div className="space-y-5 py-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Slug">
                    <code className="break-all rounded-md bg-muted px-2 py-1 font-mono text-xs">
                      {program.slug}
                    </code>
                  </Field>

                  <Field label="ID">
                    <code className="break-all rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {program._id}
                    </code>
                  </Field>
                </div>

                <Separator />

                <Field label="Description">
                  {program.description ? (
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
                      {program.description}
                    </p>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </Field>

                <Separator />

                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Subprograms ({program.subprograms?.length ?? 0})
                  </p>

                  {!program.subprograms?.length ? (
                    <p className="text-sm text-muted-foreground">None</p>
                  ) : (
                    <ul className="space-y-3">
                      {program.subprograms.map((sp, i) => (
                        <li
                          key={`${sp.slug}-${i}`}
                          className="rounded-lg border bg-muted/30 p-3 text-sm"
                        >
                          <p className="font-medium">{sp.title}</p>

                          <code className="mt-0.5 block break-all text-xs text-muted-foreground">
                            {sp.slug}
                          </code>

                          {sp.description ? (
                            <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground">
                              {sp.description}
                            </p>
                          ) : null}

                          {sp.types?.length ? (
                            <div className="mt-3 border-t border-border/60 pt-2">
                              <p className="mb-1.5 text-[10px] font-semibold uppercase text-muted-foreground">
                                Types ({sp.types.length})
                              </p>

                              <ul className="space-y-2">
                                {sp.types.map((t, ti) => (
                                  <li
                                    key={`${t.slug}-${ti}`}
                                    className="rounded border border-border/80 bg-background/80 px-2 py-1.5 text-xs"
                                  >
                                    <span className="font-medium">
                                      {t.title}
                                    </span>

                                    <span className="mx-1.5 text-muted-foreground">
                                      ·
                                    </span>

                                    <code className="break-all text-[11px] text-muted-foreground">
                                      {t.slug}
                                    </code>

                                    {t.urlslug ? (
                                      <span className="mt-0.5 block break-all text-[11px] text-muted-foreground">
                                        URL: {t.urlslug}
                                      </span>
                                    ) : null}

                                    {t.description ? (
                                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                        {t.description}
                                      </p>
                                    ) : null}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Short-term programs ({shorttermPrograms.length})
                  </p>

                  {!shorttermPrograms.length ? (
                    <p className="text-sm text-muted-foreground">None</p>
                  ) : (
                    <ul className="space-y-2">
                      {shorttermPrograms.map((st, i) => (
                        <li
                          key={st._id || `${st.slug}-${i}`}
                          className="rounded-lg border bg-muted/30 p-3 text-sm"
                        >
                          <p className="font-medium">{st.title}</p>

                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                            <span>
                              slug: <code>{st.slug}</code>
                            </span>

                            <span>
                              url: <code>{st.urlslug}</code>
                            </span>
                          </div>

                          {st.description ? (
                            <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed">
                              {st.description}
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            <DialogFooter className="shrink-0 border-t px-6 py-3">
              <Button type="button" variant="outline" onClick={onClose}>
                Close
              </Button>

              <Button type="button" asChild>
                <Link href={`/admin/programs/${program.slug}/edit`}>
                  Edit program
                </Link>
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
