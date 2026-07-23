// // lib/getPrograms.ts
// import axios from "axios";

// export async function getPrograms() {
//   const res = await axios.get("/api/programs");

//   return res.data;
// }

import { ensureDb } from "@/lib/api/db";
import Program from "@/models/Program";

export async function getPrograms() {
  await ensureDb();

  const programs = await Program.find({}).lean();

  return JSON.parse(JSON.stringify(programs));
}