'use client'
import { SignUpForm } from '@/components/sign-up'
import axios from 'axios';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

export default function UpdateUser() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  const api = "http://localhost:3000" 
  const params = useParams();
  const id = params.id as string;
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${api}/api/authentication/signup/${id}`);
      setData(response.data.data || {});
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to load user data');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadData();
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-6 md:p-5 min-h-screen">
        <div className="text-lg">Loading user data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-6 md:p-5 min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
        <div className="text-red-500 text-center max-w-md p-8 rounded-lg bg-red-50">
          {error}
        </div>
        <Link 
          href="/admin/authentication-signups" 
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Go to users list
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 md:p-5">
      <div className="w-full max-w-sm md:max-w-3xl">
        <SignUpForm {...data} />
      </div>
    </div>
  );
}

