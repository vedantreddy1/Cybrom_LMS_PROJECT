// lib/getPrograms.ts
import axios from "axios";

export async function getPrograms() {
  const res = await axios.get("/api/programs");

  return res.data;
}
