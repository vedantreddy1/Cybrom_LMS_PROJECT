"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import MediaTable from "../mediaTable";


export default function MediaPage() {
  const [myData, setMyData] = useState([]);
  const loadData = async () => {
    const res = await axios.get("/api/partnerMedia");
    const newData = await res.data;
    setMyData(newData);

    console.log( newData);
  };

  useEffect(() => {
    loadData();
  }, []);
const deletedMedia = async (id: string) => {
  await axios.delete(`/api/partnerMedia/${id}`);
  loadData();
};
  

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">All Media</h1>

      <MediaTable data={myData} onDelete={deletedMedia} />
    </div>
  );
}
