
// // import { ObjectId } from "mongoose";

// // export type TypeType = {
// //   title: string;
// //   slug: string;
// //   urlslug: string;
// //   description?: string;
// //   imageUrl?: string;
// // };

// // export type SubprogramType = {
// //   title: string;
// //   slug: string;
// //   description?: string;
// //    imageUrl?: string;
// //   bgColor?: string;
// //   buttonText?: string;
// //   types: TypeType[];
// //   shorttermPrograms
// // };

// // export type ShortTermProgramType = {
// //   _id: string ;
// //   title: string;
// //   slug: string;
// //   urlslug: string;
// //   description?: string;
 
// // };

// // export type Program = {
// //   _id: string;
// //   title: string;
// //   slug: string;
// //   description?: string;
// //   subprograms: SubprogramType[];
// //   types: TypeType[];
// //   shorttermprograms: ShortTermProgramType[];
// // };

// export type TypeType = {
//   title: string;
//   slug: string;
//   urlslug: string;
//   description?: string;
//   imageUrl?: string;
// };

// export type ShortTermProgramType = {
//   _id: string;
//   title: string;
//   slug: string;
//   urlslug: string;
//   description?: string;
// };

// export type SubprogramType = {
//   title: string;
//   slug: string;
//   description?: string;
//   imageUrl?: string;
//   bgColor?: string;
//   buttonText?: string;

//   types: TypeType[];

//   // ADD THIS
//   shorttermprograms: ShortTermProgramType[];
// };

// export type Program = {
//   _id: string;
//   title: string;
//   slug: string;
//   description?: string;

//   subprograms: SubprogramType[];

//   // Keep these only if your application actually uses
//   // program-level types.
//   types: TypeType[];

//   // REMOVE THIS
//   // shorttermprograms: ShortTermProgramType[];
// };
// / types/program.ts

export type TypeType = {
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
  imageUrl?: string;
};

export type ShortTermProgramType = {
  _id: string;
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
};

export type SubprogramType = {
  title: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  bgColor?: string;
  buttonText?: string;
  types: TypeType[];
  shorttermprograms: ShortTermProgramType[];
};

export type Program = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  subprograms: SubprogramType[];

  // Keep this only if another part of the application uses
  // program-level types.
  types: TypeType[];
};
