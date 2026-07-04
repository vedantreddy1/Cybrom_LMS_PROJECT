'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import AdmissionProcessForm from '../../../components/AdmissionProcessForm'; // adjust path
import { Loader2 } from 'lucide-react';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function EditAdmissionProcessPage() {
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(true);
  const [defaultValues, setDefaultValues] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`/api/secondPage/admissionprocess/${id}`);
        const data = res.data.data;
        // 🛠 Transform backend data into form-friendly structure
        setDefaultValues({
          heading: data.heading || '',
          title: data.title || '',
          companylogo: data.companylogo?.map((url: string) => ({ file: null, preview: url })) || [{ file: null }],
          alumni:
            data.alumni?.map((a: any) => ({
              logo: null,
              title: a.title,
              description: a.description,
              preview: a.logo,
            })) || [{ logo: null, title: '', description: '' }],
          buttontext: data.buttontext || '',
          buttonlink: data.buttonlink || '',
          bgimage: null, // file upload (but you can also show preview separately)
          bgimagePreview: data.bgimage,
          cards:
            data.cards?.map((c: any) => ({
              bgcolor: c.bgcolor,
              title: c.title,
              description: c.description,
            })) || [{ bgcolor: '', title: '', description: '' }],
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin w-8 h-8 text-muted-foreground" />
      </div>
    );
  }

  if (!defaultValues) {
    return <p className="text-center text-red-500">⚠️ Failed to load admission process.</p>;
  }

  return (
    <section className="">
      <header className='p-3'>
        <Card className='flex rounded-md flex-row p-5 items-center justify-between'>
          <h1 className="text-xl font-bold mb-2">Update Admission Process</h1>
          <Button>
            <Link href='/admin/secondPage/admissionprocess'>See Admission Process Table</Link>
          </Button>
        </Card>
      </header>
      <AdmissionProcessForm id={id} defaultValues={defaultValues} />
    </section>
  );
}
