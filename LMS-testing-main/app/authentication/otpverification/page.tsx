"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Card } from "@/components/ui/card"
import axios from "axios"
import { useRouter } from "next/navigation"

const FormSchema = z.object({
  pin: z
    .string()
    .regex(/^\d{6}$/, {
      message: "Your one-time password must be exactly 6 digits.",
    }),
});



export default function InputOTPForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
    },
  })

  const router = useRouter();

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  async function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      const response = await axios.post(`${api}/api/authentication/otpverification`, data)
      toast.success(response.data.message || 'otp verified ✅')
    
      const id = response.data?.data?._id
      router.push(`/authentication/resetpassword`)
    } catch (error:any) {

      toast.error(error.response.data.message)
    }
  }

  return (
<section className="min-h-screen w-full flex items-center justify-center bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] p-4">
  <Card className="w-full max-w-md p-6 shadow-lg border rounded-xl bg-white relative">

    {/* Back Button */}
    <Button
      variant="ghost"
      className="absolute left-4 top-4 flex items-center gap-2 text-gray-700 hover:text-black"
      onClick={() => router.back()}
    >
      ← Back
    </Button>

    {/* Header Section */}
    <div className="text-center mt-6 mb-6 space-y-1">
      <h1 className="text-2xl font-bold text-gray-800">Verify Your Email</h1>
      <p className="text-gray-600 text-sm">
        A 6-digit OTP has been sent to your email address.  
        Please enter it below to continue.
      </p>
    </div>

    {/* Additional Content */}
    <div className="text-center mb-6">
      <p className="text-sm text-gray-500">
        This verification helps us keep your account safe and secure.
        Make sure not to share your OTP with anyone.
      </p>
    </div>

    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem className="flex flex-col items-center">
              <FormLabel className="text-center">Enter OTP</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription className="text-center mt-2">
                Please enter the verification code you received.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full py-2 text-md">
          Verify OTP
        </Button>
      </form>
    </Form>

    {/* Footer Section */}
    <div className="text-center mt-6">
      {/* <p className="text-sm text-gray-600">
        Didn’t receive the OTP?{" "}
        <span className="text-blue-600 font-medium cursor-pointer hover:underline">
          Resend code
        </span>
      </p> */}

      <p className="text-xs text-gray-400 ">
        If the code doesn't arrive in a few minutes, check your spam folder.
      </p>
    </div>

  </Card>
</section>


  )
}
