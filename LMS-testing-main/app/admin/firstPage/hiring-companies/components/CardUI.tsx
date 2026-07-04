'use client'

import HighlightComp from '@/components/HighlightComp'
import axios from 'axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

type AnnualSalary = {
  logo?: string
  averageLPA?: string
  description?: string
  bgcolor?: string
}

type Company = {
  slug: string
  highlightWord:string
  annualSalaries?: AnnualSalary[]
  title1: string
  title2: string
}

interface UICardProps {
  slug: string
}

const UICard = ({ slug }: UICardProps) => {
  const [company, setCompany] = useState<Company | null>(null)
  const [annualSalary, setAnnualSalary] = useState<AnnualSalary[]>([])
  const api = process.env.NEXT_PUBLIC_BASE_URL

  const loadData = async () => {
    try {
      const response = await axios.get(`${api}/api/hiring-companies`)
      const allCompanies: Company[] = response.data?.data || []

      // Filter company by slug
      const filteredCompany = allCompanies.find(c => c.slug === slug) || null
      setCompany(filteredCompany)
      setAnnualSalary(filteredCompany?.annualSalaries || [])
    } catch (error) {
      console.error('Error fetching hiring companies:', error)
    }
  }

  useEffect(() => {
    if (slug) loadData()
  }, [slug])

  if (!company) return null

  return (
    <main>
      <section className="max-w-full mx-auto">
        {/* Company Titles */}
        <div className="text-center mb-8 sm:text-xl grid grid-cols-1 items-center justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
            {/* <span className="text-[#DB5616]">
              {company?.title1?.slice(0, Math.ceil(company?.title1?.length / 2))}
            </span> */}
             <HighlightComp
                title={company?.title1 || "Orbit Gallery"}
                highlight={company?.highlightWord}
                
              />
          </h2>
          <h2 className="text-[24px]">{company.title2}</h2>
        </div>

        {/* Annual Salary Cards */}
       <section className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5">
  {annualSalary.map((item, index) => (
    <div
      key={index}
      className="w-full h-28 rounded-2xl bg-white shadow-sm flex items-center justify-center border-b-6 transition-transform hover:scale-102 px-3"
      style={{ borderBottomColor: item.bgcolor || '#ccc' }}
    >
      <div className="flex items-center gap-3 w-full">
        
        {/* Logo */}
        {item.logo ? (
          <div className="h-18 w-18 flex items-center justify-center flex-shrink-0">
            <Image
              src={item.logo}
              alt="Company Logo"
              width={80}
              height={80}
              className="object-contain max-h-full max-w-full"
            />
          </div>
        ) : (
          <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 flex-shrink-0">
            N/A
          </div>
        )}

        {/* Content */}
        <div className="w-full overflow-hidden">
          <h3 className="text-neutral-800 text-lg font-bold truncate">
            {item.averageLPA || "N/A"}
          </h3>
          <p className="text-neutral-500 text-sm font-semibold truncate">
            {item.description || "No description"}
          </p>
        </div>

      </div>
    </div>
  ))}
</section>

      </section>
    </main>
  )
}

export default UICard
