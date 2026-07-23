"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HorizontalCareerCards({
  serverCareers = [],
}: {
  serverCareers: any[];
}) {
  const [active, setActive] = useState<number>(0);
  const careers = serverCareers;

  const colors = [
    "#F9AF53",
    "#56B8E4",
    "#155C8F",
    "#D75715",
    "#117A8B",
    "#E67E22",
    "#F4E2B6",
  ];

  return (
    <>
      <h2 className="text-3xl text-center md:text-4xl font-bold text-black mb-6">
        Every student, a success story to inspire you!
   

      </h2>

      <section className="flex justify-center items-center py-6 w-full">
        <div className="w-full max-w-full md:max-w-[1300px] ">
          <div className="flex md:flex-row flex-col gap-3 w-full">

            {careers.map((item, i) => {
              const isActive = active === i;
              const bgColor = colors[i % colors.length];
const imageSrc = item?.imageTop || item?.imageBottom || item?.image || null;
              return (
                <motion.div
                  key={i}
                  layout
                  onClick={() => setActive(i)}
                  transition={{ layout: { duration: 0.5, ease: "easeInOut" } }}
                  className="
                    relative rounded-xl cursor-pointer overflow-hidden 
                    md:flex md:flex-col text-white 
                    md:h-[500px] w-full
                  "
                  style={{
                    backgroundColor: bgColor,
                    flex: isActive ? 2.5 : 1,
                  }}
                >
                  {/* ------------------ MOBILE VIEW ------------------ */}
                  <div className="md:hidden w-full">
                    {/* ACTIVE: Big top image */}
                    {isActive ? (
                      <>
                        <div className="relative w-full bg-white rounded-b-xl p-1">
                          {/* <Image
                            src={item.imageTop || item.image}
                            alt={item.title}
                            width={800}
                            height={450}
                            sizes="(max-width:768px) 100vw, 500px"
                            className="w-full h-auto object-contain rounded-xl"
                          /> */}
                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={item?.title || "Career"}
                              fill
                              sizes="64px"
                              className="object-contain"
                            />
                          ) : null}
                        </div>

                        <div className="p-4 text-center">
                          <h2 className="font-bold text-lg">{item.title}</h2>
                          <p className="text-sm mt-2">{item.description}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* INACTIVE: FIXED LAYOUT → row with title left + image right */}
                        <div className="flex items-center justify-between px-3 py-3 w-full">
                          {/* Title */}
                          <div className="flex-1 pr-3">
                            <h2 className="font-bold text-base text-left">
                              {item.title}
                            </h2>
                          </div>

                          {/* Small Image RIGHT ALWAYS VISIBLE */}
                          <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
                            {/* <Image
                              src={item.imageBottom || item.image}
                              alt={item.title}
                              fill
                              sizes="64px"
                              className="object-contain"
                            /> */}
                            <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
                              {imageSrc ? (
                                <Image
                                  src={imageSrc}
                                  alt={item?.title || "Career"}
                                  fill
                                  sizes="64px"
                                  className="object-contain"
                                />
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* ------------------ DESKTOP VIEW ------------------ */}
                  <div className="hidden md:block relative w-full h-full">
                    {isActive ? (
                      <>
                        <div className="relative w-full h-[70%]">
                          {/* <Image
                            src={item.imageTop || item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width:768px) 100vw, 600px"
                            className="object-cover"
                          /> */}
                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={item?.title || "Career"}
                              fill
                              sizes="(max-width:768px) 100vw, 600px"
                              className="object-cover"
                            />
                          ) : null}
                        </div>

                        <div className="p-4 text-center">
                          <h2 className="font-bold text-lg">{item.title}</h2>
                          <p className="text-sm mt-2">{item.description}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="p-4 text-center">
                          <h2 className="font-bold text-lg">{item.title}</h2>
                        </div>

                        <div className="relative w-full h-[70%]">
                          {/* <Image
                            src={item.imageBottom || item.image}
                            alt={item.title}
                            fill
                            sizes="300px"
                            className="object-cover"
                          /> */}

                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={item?.title || "Career"}
                              fill
                              sizes="300px"
                              className="object-cover"
                            />
                          ) : null}
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
