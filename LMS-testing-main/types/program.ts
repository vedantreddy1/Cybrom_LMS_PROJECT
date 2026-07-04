
import { ObjectId } from "mongoose";

export type TypeType = {
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
  imageUrl?: string;
};

export type SubprogramType = {
  title: string;
  slug: string;
  description?: string;
   imageUrl?: string;
  bgColor?: string;
  buttonText?: string;
  types: TypeType[];
};

export type ShortTermProgramType = {
  _id: string ;
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
 
};

export type Program = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  subprograms: SubprogramType[];
  types: TypeType[];
  shorttermprograms: ShortTermProgramType[];
};
