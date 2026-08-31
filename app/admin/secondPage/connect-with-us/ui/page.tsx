// 'use client'
// import { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import axios from "axios";
// import { toast } from "sonner";
// import Image from "next/image";
// import Link from "next/link";
// import {connectWithUsSchema, ConnectWithUsFormType } from "@/lib/validations/connectWithUsSchema";

// type ContactWith = {
//   _id?: string;
//   logo?: string;
//   title?: string;
//   subtitle?: string;
// };

// type ConnectWithUs = {
//   _id?: string;
//   maintitle?: string;
//   logo?: string;
//   title?: string;
//   description?: string;
//   bgimage?: string;
//   checkbox?: {
//     check?: boolean;
//     title?: string;
//     link?: string;
//   };
//   button?: string;
//   contactwith?: ContactWith[];
//   mapurl?: string;
// };

// export default function ConnectWithUsUI() {
//   const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
//   const [data, setData] = useState<ConnectWithUs | null>(null);
//   const [loading, setLoading] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm<ConnectWithUsFormType>({
//     resolver: zodResolver(connectWithUsSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       contact: "",
//       course: "",
//     },
//   });

//   const loadData = async () => {
//     try {
//       const response = await axios.get(`${api}/api/secondPage/connectwithus`);
//       setData(response?.data?.data[0] || {});

//     } catch (error) {
   
//     }
//   };
//   useEffect(() => {
//     loadData();
//   }, []);

//   const onSubmit = async (formdata: ConnectWithUsFormType) => {
//     try {
//       setLoading(true);
//       const response = await axios.post(`${api}/api/secondPage/contact`, formdata);
//       toast.success(response?.data?.message || "Data Submitted Successfully");
//       reset();
//     } catch (error) {
//       toast.error("Something went wrong!");
//     }
//     setLoading(false);
//   };

//   function getLastWord(str: string = "") {
//     str = str.trim();
//     if (!str) return "";
//     const words = str.split(" ");
//     return words[words.length - 1];
//   }
//   let str = data?.title?.trim() || "";
//   let lastword = getLastWord(str);
//   let remaining = str.includes(" ")
//     ? str.substring(0, str.lastIndexOf(" "))
//     : "";

//   return (
//     <>
//       <section className="w-full mt-10 mb-10 px-4">
//         <h2 className="text-3xl md:text-4xl font-bold text-center">
//           {data?.maintitle}
//         </h2>

//         <div
//           className=" md:max-w-5xl content-between mx-auto grid lg:grid-cols-2 gap-2 rounded-4xl shadow-xl overflow-hidden"
//           style={{
//             backgroundImage: `url(${data?.bgimage || ""})`,
//             backgroundSize: "contain",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//           }}
//         >
//           {/* Left Side - Form */}
//           <div className=" p-10 md:pl-15 pb-8 flex flex-col justify-between">
//             <Image
//               src={data?.logo || '/placeholder.png'}
//               height={140}
//               width={140}
//               alt="logo"
//               className="object-contain mb-4 h-auto"
//             />
//             <h2 className="text-xl text-orange-500 md:text-3xl font-bold">
//               <span className="text-black">{remaining}{' '}</span>
//               <span className="text-orange-500">{lastword}</span>
//             </h2>
//             <p className="text-gray-600 text-xs mt-3 mb-3">{data?.description}</p>

//             <form
//               className="space-y-4 text-black placeholder:text-black"
//               onSubmit={handleSubmit(onSubmit)}
//             >
//               <input
//                 id="name"
//                 placeholder="Enter your name *"
//                 {...register("name")}
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
//               />
//               {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}

//               <input
//                 id="email"
//                 type="email"
//                 placeholder="Enter your email *"
//                 {...register("email")}
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
//               />
//               {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}

//               <input
//                 id="contact"
//                 type="number"
//                 placeholder="Enter your phone number *"
//                 {...register("contact")}
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
//               />
//               {errors.contact && <p className="text-red-500 text-xs">{errors.contact.message}</p>}

//               <input
//                 id="course"
//                 placeholder="Enter course name *"
//                 {...register("course")}
//                 className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
//               />
//               {errors.course && <p className="text-red-500 text-xs">{errors.course.message}</p>}

//               {data?.checkbox?.check && (
//                 <div className="flex items-center justify-start gap-2">
//                   <Checkbox
//                     id="agree"
//                     checked={false}
//                   />
//                   <Label htmlFor="agree" className="text-sm">
//                     <Link
//                       href={data.checkbox.link || ""}
//                       className="text-blue-600 underline"
//                     >
//                       {data.checkbox.title}
//                     </Link>
//                   </Label>
//                 </div>
//               )}
//               {/* {errors.agree && <p className="text-red-500 text-xs">{errors.agree.message}</p>} */}

//               <Button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-md py-6"
//               >
//                 {loading ? ('Submitting ...') : (data?.button || "Submit")}
//               </Button>
//             </form>

//             {/* Footer contact info */}
//             <div className="flex items-center justify-between gap-5 mt-3 text-sm text-gray-700">
//               {data?.contactwith?.map((c, index) => (
//                 <div key={index} className="flex w-auto items-center gap-4">
//                   <Image
//                     src={c.logo || "/placeholder.png"}
//                     height={20}
//                     width={20}
//                     alt="logo"
//                     className="object-contain h-auto"
//                   />
//                   <div className="flex items-start justify-center  flex-col">
//                     <span className="font-semibold text-xs">{c.title}</span>
//                     <span className="font-bold text-xs">{c.subtitle}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Side - Map */}
//           <div className="rounded-4xl flex items-center justify-end">
//             <div className="w-70 hidden md:block h-full" style={{ backgroundColor: '#DB5616' }}></div>
//             <div className="flex relative md:absolute md:mr-20 w-full md:w-100 h-140 min-h-[300px] md:min-w-[80px] lg:min-h-[300px] rounded-4xl overflow-hidden">
//               {data?.mapurl ? (
//                 <iframe
//                   src={data?.mapurl}
//                   width="100%"
//                   height="100%"
//                   style={{ border: 0 }}
//                   allowFullScreen
//                   loading="lazy"
//                   className="w-full h-full rounded-4xl"
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center text-gray-500">
//                   Map not available
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import Link from "next/link";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import {
  connectWithUsSchema,
  ConnectWithUsFormType,
} from "@/lib/validations/connectWithUsSchema";

type ContactWith = {
  _id?: string;
  logo?: string;
  title?: string;
  subtitle?: string;
};

type ConnectWithUs = {
  _id?: string;
  maintitle?: string;
  logo?: string;
  title?: string;
  description?: string;
  bgimage?: string;
  checkbox?: {
    check?: boolean;
    title?: string;
    link?: string;
  };
  button?: string;
  contactwith?: ContactWith[];
  mapurl?: string;
};

/*
 * IMPORTANT:
 * This version does NOT use a map iframe.
 *
 * The previous iframe approach was showing:
 * "This content is blocked."
 *
 * We now create the map directly with Leaflet + OpenStreetMap.
 *
 * Install once:
 *
 * npm install leaflet
 * npm install -D @types/leaflet
 *
 * If you already installed react-leaflet from the previous attempt,
 * that is fine, but this component does not require react-leaflet.
 */

/* ---------------------------------------------------------
   MAP COMPONENT
--------------------------------------------------------- */

type CybromMapProps = {
  latitude?: number;
  longitude?: number;
  zoom?: number;
};

function CybromMap({
  latitude = 23.239,
  longitude = 77.413,
  zoom = 15,
}: CybromMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Prevent Leaflet from being initialized twice in React Strict Mode.
    if (mapRef.current) {
      return;
    }

    const map = L.map(mapContainerRef.current, {
      center: [latitude, longitude],
      zoom,
      scrollWheelZoom: false,
      dragging: true,
      zoomControl: true,
      attributionControl: true,
    });

    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    /*
     * Use a CSS-based marker instead of Leaflet's default image.
     * This avoids the common Next.js broken-marker-icon problem.
     */
    const markerIcon = L.divIcon({
      className: "cybrom-map-marker",
      html: `
        <div style="
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          background: #DB5616;
          border: 4px solid #ffffff;
          box-shadow: 0 5px 16px rgba(0,0,0,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        ">
          <div style="
            width: 10px;
            height: 10px;
            border-radius: 9999px;
            background: #ffffff;
          "></div>

          <div style="
            position: absolute;
            left: 50%;
            bottom: -9px;
            transform: translateX(-50%);
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 11px solid #DB5616;
          "></div>
        </div>
      `,
      iconSize: [38, 49],
      iconAnchor: [19, 49],
      popupAnchor: [0, -49],
    });

    const marker = L.marker([latitude, longitude], {
      icon: markerIcon,
    }).addTo(map);

    marker.bindPopup(`
      <div style="min-width: 210px; font-family: Arial, sans-serif;">
        <div style="
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 6px;
        ">
          Cybrom Technology
        </div>

        <div style="
          font-size: 12px;
          line-height: 1.5;
          color: #64748b;
        ">
          185, Zone-I, Maharana Pratap Nagar,
          Bhopal, Madhya Pradesh – 462011
        </div>
      </div>
    `);

    // Make sure Leaflet calculates the container size correctly.
    window.setTimeout(() => {
      map.invalidateSize();
    }, 100);

    const handleResize = () => {
      map.invalidateSize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [latitude, longitude, zoom]);

  return (
    <div
      ref={mapContainerRef}
      className="h-full w-full"
      style={{
        minHeight: "350px",
        zIndex: 1,
      }}
    />
  );
}

/* ---------------------------------------------------------
   MAIN COMPONENT
--------------------------------------------------------- */

export default function ConnectWithUsUI() {
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const [data, setData] = useState<ConnectWithUs | null>(null);
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConnectWithUsFormType>({
    resolver: zodResolver(connectWithUsSchema),
    defaultValues: {
      name: "",
      email: "",
      contact: "",
      course: "",
    },
  });

  /* -------------------------------------------------------
     LOAD CMS DATA
  ------------------------------------------------------- */

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const response = await axios.get(`${api}/api/secondPage/connectwithus`);

        if (mounted) {
          setData(response?.data?.data?.[0] || null);
        }
      } catch (error) {
        console.error("Connect With Us API Error:", error);

        if (mounted) {
          setData(null);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [api]);

  /* -------------------------------------------------------
     FORM SUBMIT
  ------------------------------------------------------- */

  const onSubmit = async (formdata: ConnectWithUsFormType) => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${api}/api/secondPage/contact`,
        formdata,
      );

      toast.success(
        response?.data?.message ||
          "Your enquiry has been submitted successfully!",
      );

      reset();
      setAgree(false);
    } catch (error) {
      console.error("Contact form error:", error);

      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* -------------------------------------------------------
     TITLE
  ------------------------------------------------------- */

  const titleParts = useMemo(() => {
    const title = data?.title?.trim() || "";

    if (!title) {
      return {
        first: "Start Your",
        last: "Journey",
      };
    }

    const words = title.split(/\s+/);

    if (words.length === 1) {
      return {
        first: "",
        last: words[0],
      };
    }

    return {
      first: words.slice(0, -1).join(" "),
      last: words[words.length - 1],
    };
  }, [data?.title]);

  /* -------------------------------------------------------
     GOOGLE MAPS DIRECTIONS

     This is ONLY a normal link opened in a new tab.
     It is NOT loaded inside an iframe, so Google cannot
     block the page.
  ------------------------------------------------------- */

  const googleMapsUrl = useMemo(() => {
    const address =
      "Cybrom Technology, 185 Zone-I, Maharana Pratap Nagar, Bhopal, Madhya Pradesh 462011";

    return (
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(address)
    );
  }, []);

  /* -------------------------------------------------------
     MAP COORDINATES

     These are used only for the Leaflet/OpenStreetMap map.
     If you later add latitude/longitude to your CMS,
     replace these defaults with those fields.
  ------------------------------------------------------- */

  const mapLatitude = 23.239;
  const mapLongitude = 77.413;

  return (
    <section className="w-full bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* =================================================
            MAIN HEADING
        ================================================= */}

        {data?.maintitle && (
          <div className="mb-8 text-center md:mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
              {data.maintitle}
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-orange-500" />
          </div>
        )}

        {/* =================================================
            MAIN CARD
        ================================================= */}

        <div
          className="
            grid
            overflow-hidden
            rounded-[28px]
            border border-slate-200
            bg-white
            shadow-[0_20px_60px_rgba(15,23,42,0.10)]
            lg:grid-cols-[1.05fr_0.95fr]
          "
        >
          {/* =================================================
              LEFT — FORM
          ================================================= */}

          <div className="relative p-6 sm:p-8 md:p-10 lg:p-12">
            {/* Orange top line */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-orange-500 to-orange-400" />

            {/* Logo */}

            {data?.logo && (
              <div className="mb-7">
                <img
                  src={data.logo}
                  alt="Cybrom"
                  className="h-12 w-auto max-w-[170px] object-contain object-left"
                />
              </div>
            )}

            {/* Title */}

            <div className="mb-7">
              <h3 className="text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
                {titleParts.first && <span>{titleParts.first} </span>}

                <span className="text-orange-500">{titleParts.last}</span>
              </h3>

              {data?.description && (
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 md:text-[15px]">
                  {data.description}
                </p>
              )}
            </div>

            {/* =================================================
                FORM
            ================================================= */}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* NAME */}

              <div>
                <Label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full Name <span className="text-orange-500">*</span>
                </Label>

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  {...register("name")}
                  className={`
                    w-full rounded-xl border bg-slate-50
                    px-4 py-3.5 text-sm text-slate-900
                    outline-none transition-all
                    placeholder:text-slate-400
                    focus:bg-white focus:ring-2
                    ${
                      errors.name
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-orange-500 focus:ring-orange-100"
                    }
                  `}
                />

                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* EMAIL */}

              <div>
                <Label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address <span className="text-orange-500">*</span>
                </Label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  {...register("email")}
                  className={`
                    w-full rounded-xl border bg-slate-50
                    px-4 py-3.5 text-sm text-slate-900
                    outline-none transition-all
                    placeholder:text-slate-400
                    focus:bg-white focus:ring-2
                    ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-orange-500 focus:ring-orange-100"
                    }
                  `}
                />

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* PHONE */}

              <div>
                <Label
                  htmlFor="contact"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Phone Number <span className="text-orange-500">*</span>
                </Label>

                <input
                  id="contact"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  {...register("contact")}
                  className={`
                    w-full rounded-xl border bg-slate-50
                    px-4 py-3.5 text-sm text-slate-900
                    outline-none transition-all
                    placeholder:text-slate-400
                    focus:bg-white focus:ring-2
                    ${
                      errors.contact
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-orange-500 focus:ring-orange-100"
                    }
                  `}
                />

                {errors.contact && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.contact.message}
                  </p>
                )}
              </div>

              {/* COURSE */}

              <div>
                <Label
                  htmlFor="course"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Course Interested In{" "}
                  <span className="text-orange-500">*</span>
                </Label>

                <input
                  id="course"
                  type="text"
                  placeholder="e.g. Full Stack Development"
                  {...register("course")}
                  className={`
                    w-full rounded-xl border bg-slate-50
                    px-4 py-3.5 text-sm text-slate-900
                    outline-none transition-all
                    placeholder:text-slate-400
                    focus:bg-white focus:ring-2
                    ${
                      errors.course
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-orange-500 focus:ring-orange-100"
                    }
                  `}
                />

                {errors.course && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.course.message}
                  </p>
                )}
              </div>

              {/* CHECKBOX */}

              {data?.checkbox?.check && (
                <div className="flex items-start gap-3 pt-1">
                  <Checkbox
                    id="agree"
                    checked={agree}
                    onCheckedChange={(checked) => {
                      setAgree(checked === true);
                    }}
                    className="mt-0.5"
                  />

                  <Label
                    htmlFor="agree"
                    className="cursor-pointer text-xs leading-5 text-slate-500"
                  >
                    {data.checkbox.link ? (
                      <Link
                        href={data.checkbox.link}
                        className="text-orange-500 underline underline-offset-2"
                      >
                        {data.checkbox.title}
                      </Link>
                    ) : (
                      data.checkbox.title
                    )}
                  </Label>
                </div>
              )}

              {/* SUBMIT */}

              <Button
                type="submit"
                disabled={loading}
                className="
                  h-14 w-full rounded-xl
                  bg-orange-500
                  text-base font-semibold text-white
                  shadow-lg shadow-orange-500/20
                  transition-all
                  hover:bg-orange-600
                  hover:shadow-orange-500/30
                  disabled:cursor-not-allowed
                  disabled:opacity-70
                "
              >
                {loading ? "Submitting..." : data?.button || "Submit Enquiry"}
              </Button>
            </form>

            {/* =================================================
                CONTACT INFORMATION
            ================================================= */}

            {data?.contactwith && data.contactwith.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                {data.contactwith.map((c, index) => (
                  <div key={c._id || index} className="flex items-center gap-3">
                    {c.logo && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                        <img
                          src={c.logo}
                          alt=""
                          className="h-5 w-5 object-contain"
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      {c.title && (
                        <p className="text-xs text-slate-400">{c.title}</p>
                      )}

                      {c.subtitle && (
                        <p className="mt-0.5 truncate text-sm font-semibold text-slate-700">
                          {c.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* =================================================
              RIGHT — MAP
          ================================================= */}

          <div className="relative min-h-[560px] overflow-hidden bg-[#DB5616] lg:min-h-full">
            {/* Orange background */}

            <div className="absolute inset-0 bg-gradient-to-br from-[#DB5616] via-[#E56322] to-[#C94D10]" />

            <div className="relative z-10 flex h-full flex-col p-5 sm:p-6 lg:p-7">
              {/* MAP HEADER */}

              <div className="mb-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Visit Us
                </p>

                <h3 className="mt-1 text-2xl font-bold">Find Our Location</h3>

                <p className="mt-2 text-sm leading-5 text-white/80">
                  Visit our training centre and meet our admission team.
                </p>
              </div>

              {/* =================================================
                  REAL LEAFLET MAP

                  NO IFRAME
                  NO GOOGLE MAPS EMBED
                  NO API KEY
              ================================================= */}

              <div
                className="
                  relative h-[350px] w-full
                  overflow-hidden rounded-2xl
                  bg-white shadow-2xl
                  md:h-[400px]
                  lg:h-[430px]
                "
              >
                <CybromMap
                  latitude={mapLatitude}
                  longitude={mapLongitude}
                  zoom={15}
                />
              </div>

              {/* ADDRESS */}

              <div className="mt-4 rounded-xl bg-black/10 p-4 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg">
                    📍
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Cybrom Technology
                    </p>

                    <p className="mt-1 text-sm leading-5 text-white">
                      185, Zone-I, Maharana Pratap Nagar, Bhopal, Madhya Pradesh
                      – 462011
                    </p>
                  </div>
                </div>
              </div>

              {/* GOOGLE MAPS BUTTON */}

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-4 flex h-12 w-full
                  items-center justify-center
                  rounded-xl bg-white
                  text-sm font-semibold
                  text-[#DB5616]
                  shadow-lg
                  transition-all duration-200
                  hover:-translate-y-0.5
                  hover:shadow-xl
                "
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
