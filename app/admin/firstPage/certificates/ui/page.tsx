"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import axios from "axios"
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CertificateCard() {
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const [certificates, setCertificates] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  const loadData = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${api}/api/certificate`)
      setCertificates(response?.data?.certificates || [])
    } catch (error) {

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  if (loading) return true
  if (!certificates.length) return 

  return (
    <section className=" min-h-auto flex items-center justify-center  my-24">
      <Card
        className="flex flex-col-reverse md:flex-row lg:flex-row shadow-lg rounded-xl overflow-visible mx-auto mt-10 bg-transparent"
        style={{
          background: "radial-gradient(59.34% 53.26% at 50% 50%, #14A4D8 0%, #176D99 100%)",
        }}
      >
        {/* Left Tab Panel */}
        <div className="w-full p-5 flex flex-col min-h-[40vh] sm:min-h-[45vh] md:min-h-[55vh] ">


          <div className="relative flex items-center bg-white p-2 md:px-3 md:w-fit lg:w-fit rounded-xl justify-start gap-2 w-full">
            {certificates.map((cert, index) => (
              <div key={index} className="relative">
                {activeIndex === index && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-md bg-[#F9A620]"
                    transition={{ type: 'spring', stiffness: 800, damping: 100 }}
                  />
                )}
                <Button
                  onClick={() => setActiveIndex(index)}
                  className={`relative py-3 px-3 md:px-10 lg:px-10 cursor-pointer font-bold transition-colors  ${activeIndex === index
                    ? "text-white bg-[#F9A620] hover:bg-transparent"
                    : "text-gray-400 bg-white hover:bg-white"
                    }`}
                >
                  {cert.tabtitle}
                </Button>
              </div>
            ))}
          </div>

         <div className="text-start my-6 mb-6">
  <section className="relative w-sm flex items-center gap-2 p-2 bg-[#F9A620] text-white font-semibold arrow-left-tip">
    <Image
      src={certificates[activeIndex].logo}
      alt="logo"
      height={32}
      width={32}
      className="object-contain"
    />
    <span>{certificates[activeIndex].subtitle}</span>
  </section>

  <h2 className="text-4xl text-white font-bold mb-2 mt-6">
    {certificates[activeIndex].title}
  </h2>
  <p className="text-sm text-white">
    {certificates[activeIndex].description}
  </p>
</div>

<style jsx>{`
.arrow-left-tip {
  position: relative;
  clip-path: polygon(
    0 0,               
    100% 0,            
    85% 50%,            
    100% 100%,          
    0 100%              
  );
}
`}</style>

        </div>

        {/* Right Content Panel */}
      {certificates[activeIndex]?.certificate && (
  <div className="md:w-full lg:w-full p-5 flex flex-col items-center justify-center relative md:mr-10">
    {/* Absolute wrapper with responsive max-width */}
    <div
      className="relative rounded-xl border-8 border-transparent shadow-md md:absolute"
      style={{
        background: "radial-gradient(59.34% 53.26% at 50% 50%, #14A4D8 0%, #176D99 100%)",
        maxWidth: "90vw",
        width: "100%",
      }}
    >
      {/* Inner container acts as the 'background' of the certificate */}
      <div className="rounded-lg">
        <Image
          src={certificates[activeIndex].certificate}
          alt={certificates[activeIndex].title}
          width={600}
          height={800}
          className="object-contain min-w-full md-w-full overflow-hidden rounded-3xl p-1 transition-opacity duration-800"
        />
      </div>
    </div>
  </div>
)}


      </Card>
    </section>
  )
}
