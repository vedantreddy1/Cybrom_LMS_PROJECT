'use client';

import CarouselForm from "../../components/HomeCrousel"
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { toast } from 'sonner';
import { Card, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type ImageObj = {
  _id?: string;
  url: string;
};

export default function EditCarouselPage() {
  const [data, setData] = useState<{ _id?: string; images: ImageObj[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const carouselId = params?.id;
  const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';

  useEffect(() => {
    const fetchData = async () => {
      if (!carouselId) return;
      try {
        const res = await axios.get(`${api}/api/homepage/home-crousel/${carouselId}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load carousel');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [carouselId]);

  if (loading) return <div>Loading...</div>;
  if (!data) return <div>Carousel not found</div>;

  return(
    <section>
    <header className='p-3'>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button>
              <Link href='/admin/homepage/home-crousel'>Home-Crousel Table</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>
     <CarouselForm initialData={data} />;
    </section>
  )
}


