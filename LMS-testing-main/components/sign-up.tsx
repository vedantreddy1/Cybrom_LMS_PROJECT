"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SignUpSchema,
  SignUpFormValues,
} from "@/lib/validations/authentication/signUpSchema";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { PERMISSIONS } from "@/lib/permission";

export function SignUpForm(
  props: Partial<SignUpFormValues> & { _id?: string },
) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      contact: "",
      password: "",
      permissions: [],
      isActive: "active",
      accessNote: "",
      ...props,
    },
  });

  // const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  const api = "http://localhost:3000";
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    reset({
      name: props.name || "",
      email: props.email || "",
      contact: props.contact || "",
      password: props.password || "",
      permissions: props.permissions || [],
      isActive: props.isActive || "active",
      accessNote: props.accessNote || "",
    });
  }, [props, reset]);

  const onSubmit = async (data: SignUpFormValues) => {
    setLoading(true);
    try {
      if (props._id) {
        const response = await axios.patch(
          `${api}/api/authentication/signup/${props._id}`,
          data,
        );
        toast.success(response.data.message || "User updated successfully!");
      } else {
        const response = await axios.post(
          `${api}/api/authentication/signup`,
          data,
        );
        toast.success(response.data.message || "Registration successful!");
      }

      router.push("/admin");
      reset({
        name: "",
        email: "",
        contact: "",
        password: "",
        permissions: [],
        isActive: "active",
        accessNote: "",
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center  p-4">
      <Card className="overflow-hidden max-w-4xl w-full shadow-lg border">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* FORM */}
          <form
            className="p-6 md:p-8 flex flex-col gap-4"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="text-center">
              <h1 className="text-2xl font-bold">
                {props._id ? "Update User" : "Create an Account"}
              </h1>
            </div>

            {/* Name */}
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name*</Label>
              <Input id="name" placeholder="John Doe" {...register("name")} />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email*</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Contact */}
            <div className="grid gap-2">
              <Label htmlFor="contact">Contact*</Label>
              <Input
                id="contact"
                placeholder="+91 9876543210"
                {...register("contact")}
              />
              {errors.contact && (
                <p className="text-red-500 text-sm">{errors.contact.message}</p>
              )}
            </div>

            {/* Password (only for new signup) */}
            {!props._id && (
              <div className="grid gap-2">
                <Label htmlFor="password">Password*</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>
            )}
            {/* <div className="grid gap-2">
              <Label>Permissions</Label>

              <div className="grid grid-cols-2 gap-2">
                {PERMISSIONS.map((permission) => {
                  const selected = watch("permissions")?.includes(permission);

                  return (
                    <label key={permission} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => {
                          const current = watch("permissions") || [];

                          if (e.target.checked) {
                            setValue("permissions", [...current, permission]);
                          } else {
                            setValue(
                              "permissions",
                              current.filter((p) => p !== permission),
                            );
                          }
                        }}
                      />

                      {permission}
                    </label>
                  );
                })}
              </div>
            </div> */}

            <Button type="submit" disabled={loading} className="w-full">
              {props._id ? "Update User" : "Sign Up"}
            </Button>

            {!props._id && (
              <p className="text-center text-sm">
                Already have an account?{" "}
                <Link
                  href="/authentication/login"
                  className="underline font-medium"
                >
                  Login
                </Link>
              </p>
            )}
          </form>

          {/* RIGHT IMAGE SIDE */}
          <div className="hidden md:flex items-center justify-center h-full w-full border-l-2 rounded-l-2xl overflow-hidden bg-white">
            <div className="relative w-full h-full">
              <Image
                src="/images/login.webp"
                alt="Security Illustration"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
