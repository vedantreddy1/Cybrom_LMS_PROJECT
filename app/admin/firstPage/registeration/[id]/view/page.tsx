'use client'
import axios from 'axios';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

const RegistrationUIView = () => {
    
      const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
      const { id } = useParams(); // grab dynamic id from URL
      const router = useRouter();
      const [loading, setLoading] = useState(true);
      const [data, setData] = useState([])
    
      // Fetch form details
      useEffect(() => {
        const fetchForm = async () => {
          try {
            const res = await axios.get(`${api}/api/firstpage/registerformui/${id}`);
            const form = res.data.data;
            setData(res.data)
          } catch (error) {
            console.error(error);
            toast.error("Failed to fetch form data");
          } finally {
            setLoading(false);
          }
        };
    
        if (id) fetchForm();
      }, []);
    
  return (
    <div>
        <pre className='text-wrap'>
            {JSON.stringify(data,null,2)}
        </pre>
    </div>
  )
}

export default RegistrationUIView