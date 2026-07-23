'use client'
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import {connectWithUsSchema, ConnectWithUsFormType } from "@/lib/validations/connectWithUsSchema";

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

export default function ConnectWithUsUI() {
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [data, setData] = useState<ConnectWithUs | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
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

  const loadData = async () => {
    try {
      const response = await axios.get(`${api}/api/secondPage/connectwithus`);
      setData(response?.data?.data[0] || {});

    } catch (error) {
   
    }
  };
  useEffect(() => {
    loadData();
  }, []);

  const onSubmit = async (formdata: ConnectWithUsFormType) => {
    try {
      setLoading(true);
      const response = await axios.post(`${api}/api/secondPage/contact`, formdata);
      toast.success(response?.data?.message || "Data Submitted Successfully");
      reset();
    } catch (error) {
      toast.error("Something went wrong!");
    }
    setLoading(false);
  };

  function getLastWord(str: string = "") {
    str = str.trim();
    if (!str) return "";
    const words = str.split(" ");
    return words[words.length - 1];
  }
  let str = data?.title?.trim() || "";
  let lastword = getLastWord(str);
  let remaining = str.includes(" ")
    ? str.substring(0, str.lastIndexOf(" "))
    : "";

  return (
    <>
      <section className="w-full mt-10 mb-10 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          {data?.maintitle}
        </h2>

        <div
          className=" md:max-w-5xl content-between mx-auto grid lg:grid-cols-2 gap-2 rounded-4xl shadow-xl overflow-hidden"
          style={{
            backgroundImage: `url(${data?.bgimage || ""})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Left Side - Form */}
          <div className=" p-10 md:pl-15 pb-8 flex flex-col justify-between">
            <Image
              src={data?.logo || '/placeholder.png'}
              height={140}
              width={140}
              alt="logo"
              className="object-contain mb-4 h-auto"
            />
            <h2 className="text-xl text-orange-500 md:text-3xl font-bold">
              <span className="text-black">{remaining}{' '}</span>
              <span className="text-orange-500">{lastword}</span>
            </h2>
            <p className="text-gray-600 text-xs mt-3 mb-3">{data?.description}</p>

            <form
              className="space-y-4 text-black placeholder:text-black"
              onSubmit={handleSubmit(onSubmit)}
            >
              <input
                id="name"
                placeholder="Enter your name *"
                {...register("name")}
                className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
              />
              {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}

              <input
                id="email"
                type="email"
                placeholder="Enter your email *"
                {...register("email")}
                className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}

              <input
                id="contact"
                type="number"
                placeholder="Enter your phone number *"
                {...register("contact")}
                className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
              />
              {errors.contact && <p className="text-red-500 text-xs">{errors.contact.message}</p>}

              <input
                id="course"
                placeholder="Enter course name *"
                {...register("course")}
                className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2"
              />
              {errors.course && <p className="text-red-500 text-xs">{errors.course.message}</p>}

              {data?.checkbox?.check && (
                <div className="flex items-center justify-start gap-2">
                  <Checkbox
                    id="agree"
                    checked={false}
                  />
                  <Label htmlFor="agree" className="text-sm">
                    <Link
                      href={data.checkbox.link || ""}
                      className="text-blue-600 underline"
                    >
                      {data.checkbox.title}
                    </Link>
                  </Label>
                </div>
              )}
              {/* {errors.agree && <p className="text-red-500 text-xs">{errors.agree.message}</p>} */}

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-md py-6"
              >
                {loading ? ('Submitting ...') : (data?.button || "Submit")}
              </Button>
            </form>

            {/* Footer contact info */}
            <div className="flex items-center justify-between gap-5 mt-3 text-sm text-gray-700">
              {data?.contactwith?.map((c, index) => (
                <div key={index} className="flex w-auto items-center gap-4">
                  <Image
                    src={c.logo || "/placeholder.png"}
                    height={20}
                    width={20}
                    alt="logo"
                    className="object-contain h-auto"
                  />
                  <div className="flex items-start justify-center  flex-col">
                    <span className="font-semibold text-xs">{c.title}</span>
                    <span className="font-bold text-xs">{c.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Map */}
          <div className="rounded-4xl flex items-center justify-end">
            <div className="w-70 hidden md:block h-full" style={{ backgroundColor: '#DB5616' }}></div>
            <div className="flex relative md:absolute md:mr-20 w-full md:w-100 h-140 min-h-[300px] md:min-w-[80px] lg:min-h-[300px] rounded-4xl overflow-hidden">
              {data?.mapurl ? (
                <iframe
                  src={data?.mapurl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full rounded-4xl"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  Map not available
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
