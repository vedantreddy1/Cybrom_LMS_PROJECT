"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import AIProgramsForm from "../../components/AIPrograms"; // Adjust path to your form component
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";

export default function EditAIProgramPage() {
  const params = useParams();
  const router = useRouter();
  const cardId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    if (!cardId) return;

    async function fetchCard() {
      try {
        const res = await axios.get(`${api}/api/thirdpage/aiprograms/${cardId}`);
        // Ensure the data matches the form shape: { cards: [ card ] }
        setData(res.data);
      } catch (err) {
        console.error("Failed to fetch card:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchCard();
  }, [cardId]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!data) return <p className="p-6">Card not found</p>;

  return (
    <div className="max-w-full mx-auto p-3">
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button>
              <Link href='/admin/thirdPage/aiprograms'>AI Programs Table</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>
      {/* <h1 className="text-2xl font-bold mb-6">✏️ Edit AI Program Card</h1> */}
      <AIProgramsForm existingData={data} />
    </div>
  );
}
