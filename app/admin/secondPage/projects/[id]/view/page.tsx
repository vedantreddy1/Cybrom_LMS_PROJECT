'use client'
import axios from 'axios'
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

const page = () => {
  const [projects, setProject] = useState<any>([])
  const [loading, setLoading] = useState(false)
  const params = useParams();
  const id = params.id as string;
  const loadData = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${api}/api/secondPage/projects/${id}`)
      setProject(response.data?.data || [])
     
    }
    catch (error: any) {
  
      toast.error(error.response?.data?.message || "Failed to load projects ❌")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData();
  }, [])

  if(loading) return <h1>Loading ....</h1>
  return (
    <div>
      <pre>
        {JSON.stringify(projects,null,2)}
      </pre>
    </div>
  )
}

export default page