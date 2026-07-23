"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";
import axios from "axios";

// Zod schema
const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const [serverError, setServerError] = useState<string | null>(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockedMinutes, setBlockedMinutes] = useState(0);
  const router = useRouter();

  const email = watch("email");

  // Check block status whenever email changes
  useEffect(() => {
    if (!email) return;

    const checkBlock = async () => {
      try {
        const res = await axios.post("/api/authentication/check-block", { email });
        if (res.data.blocked) {
          setIsBlocked(true);
          setBlockedMinutes(res.data.minutes);
        } else {
          setIsBlocked(false);
          setBlockedMinutes(0);
        }
      } catch (err:any) {
         console.log("STATUS:", err?.response?.status);
         console.log("DATA:", err?.response?.data);
         console.log("URL:", err?.config?.url);
      }
    };

    checkBlock();
  }, [email]);

  // Countdown for blocked time
  useEffect(() => {
    if (!isBlocked || blockedMinutes <= 0) return;

    const interval = setInterval(() => {
      setBlockedMinutes((prev) => {
        if (prev <= 1) {
          setIsBlocked(false);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // decrease every 1 minute

    return () => clearInterval(interval);
  }, [isBlocked, blockedMinutes]);

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);

    try {
      const res = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (res?.error) {
        setServerError(res.error);
        if (res.error.includes("Too many failed attempts")) {
          const match = res.error.match(/after (\d+) minutes/);
          if (match) setBlockedMinutes(parseInt(match[1]));
          setIsBlocked(true);
        }
        return;
      }

      toast.success("Login successful ✅");
      router.push("/admin/dashboard");
    } catch (err: any) {
      console.error(err);
      setServerError(err?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl overflow-hidden p-0 shadow-xl rounded-2xl">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 md:p-8 space-y-6">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-2xl font-bold">Welcome back</h1>
              <p className="text-muted-foreground text-balance">
                Login to your Cybrom account
              </p>
            </div>

            {serverError && <p className="text-red-500 text-sm text-center">{serverError}</p>}

            <div className="grid gap-2">
              <Label htmlFor="email">Email*</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin123@gmail.com"
                {...register("email")}
                disabled={isBlocked}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password*</Label>
                <Link
                  href="/authentication/forgotpassword"
                  className="ml-auto text-sm font-semibold underline-offset-2 hover:underline hover:text-blue-600"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="admin@#$123"
                {...register("password")}
                disabled={isBlocked}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting || isBlocked}>
              {isBlocked
                ? `Login disabled. Try again in ${blockedMinutes} min`
                : isSubmitting
                ? "Logging in..."
                : "Login"}
            </Button>

            <div className="text-center text-sm">
              Don't have an account?{" "}
              <Link href="/authentication/signup" className="underline underline-offset-4">
                Sign up
              </Link>
            </div>
          </form>

          <div className="hidden md:flex items-center justify-center h-full w-full border-l-2 rounded-l-2xl overflow-hidden bg-white">
            <div className="relative w-full h-full">
              <Image src="/images/login.webp" alt="Security Illustration" fill className="object-cover" priority />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
