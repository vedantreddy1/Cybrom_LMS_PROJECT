"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

import { ContainerScroll } from "../ui/container-scroll-animation";
import dynamic from "next/dynamic";

const HeroInquiryForm = dynamic(() => import("./HeroInquiryForm"), {
  loading: () => (
    <div className="py-10 text-center text-white">Loading form...</div>
  ),
  ssr: false,
});

type Hero = {
  bgImage: { url: string };
  logoImage: { url: string };
  highlightText: string;
  title: string;
  content: string;
  buttonText: string;
};

export default function HomeHeroSection({
  data,
  loading = false,
}: {
  data?: Hero;
  loading?: boolean;
}) {
 
  
  if (loading) {
    return (
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gray-900">
        <div className="relative z-10 max-w-5xl mx-auto px-6 space-y-6">
          <Skeleton className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full" />
          <Skeleton className="w-48 md:w-[300px] h-10 md:h-12 mx-auto rounded-full" />
          <Skeleton className="w-3/4 h-10 md:h-16 mx-auto mt-6 rounded-lg" />
          <Skeleton className="w-2/3 h-6 mx-auto mt-4 rounded-lg" />
          <Skeleton className="w-32 md:w-40 h-10 md:h-12 mx-auto mt-6 rounded-lg" />
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="flex flex-col w-full bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="pt-[25vh] sm:pt-16 flex flex-col items-center text-center px-4">
              <h1
                className="text-white font-semibold leading-tight
          text-[1.4rem] sm:text-[2rem] md:text-[3rem] lg:text-[3.5rem]"
              >
                Central India’s No.1
              </h1>

              <span
                className="block font-bold text-[#FFD580] mt-2 leading-tight
          text-[1.8rem] sm:text-[2.5rem] md:text-[3.8rem] lg:text-[4.2rem]"
                role="text"
              >
                Job-Oriented Training Institute
              </span>
            </div>
          }
        >
          <section className="relative w-full flex flex-col justify-end overflow-hidden">
            <div className="w-full aspect-video relative overflow-hidden rounded-2xl ">
              <video
                src="/videos/cybromhero.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* BOTTOM CONTACT US BUTTON */}
            <div className="absolute bottom-6 sm:bottom-10 w-full flex justify-center z-10">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="
                bg-[#C34100] text-white rounded-xl font-bold shadow-lg
                text-sm sm:text-base md:text-lg
                px-5 sm:px-7 md:px-9
                py-2.5 sm:py-3.5 md:py-4
                w-[150px] sm:w-auto
                hover:bg-[#ff7a1f] transition-all duration-200
              "
                  >
                    Contact Us
                  </Button>
                </DialogTrigger>

                <DialogContent
                  className="
              backdrop-blur-md bg-black/70 border border-white/20
              rounded-2xl
              w-[92%] sm:max-w-lg p-4 sm:p-6 md:p-7
              mx-auto
              max-h-[90vh] overflow-y-auto
            "
                >
                  {/* Form Header */}
                  <DialogHeader>
                    <DialogTitle className="text-white font-bold text-lg sm:text-xl md:text-2xl">
                      Inquiry Form
                    </DialogTitle>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1">
                      Please fill out the form below and we’ll reach you
                      shortly.
                    </p>
                  </DialogHeader>

                  <HeroInquiryForm />
                </DialogContent>
              </Dialog>
            </div>
          </section>
        </ContainerScroll>
      </div>
    </>
  );
}
