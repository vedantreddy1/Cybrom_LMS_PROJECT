'use client'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import axios from "axios"
import Swal from "sweetalert2"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import Image from "next/image"

export default function ForgetPassword() {

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [isEmailValid, setIsEmailValid] = useState(false)
  const [isEmailVerified, setIsEmailVerified] = useState(false)
  const [verifyingEmail, setVerifyingEmail] = useState(false)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  const router = useRouter();

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Verify email exists in database
  const verifyEmailExists = async (email: string): Promise<void> => {
    if (!email || !validateEmail(email)) {
      setEmailError('Please enter a valid email address')
      setIsEmailValid(false)
      setIsEmailVerified(false)
      return
    }

    setVerifyingEmail(true)
    setEmailError('')

    try {
      const response = await axios.post(`${api}/api/authentication/verifyemail`, { email })
      
      if (response.status === 200 && response.data) {
        setIsEmailValid(true)
        setIsEmailVerified(true)
        setEmailError('')
      } else {
        setEmailError('No account found with this email address')
        setIsEmailValid(false)
        setIsEmailVerified(false)
      }
    } catch (err: any) {
      console.error('Email verification error:', err)

      // Handle specific error responses
      if (err.response?.status === 404) {
        setEmailError('No account found with this email address')
      } else if (err.response?.status >= 500) {
        setEmailError('Server error. Please try again later.')
      } else if (err.code === 'NETWORK_ERROR' || !err.response) {
        setEmailError('Network error. Please check your connection.')
      } else {
        setEmailError(err.response?.data?.message || 'Unable to verify email. Please try again.')
      }

      setIsEmailValid(false)
      setIsEmailVerified(false)
    } finally {
      setVerifyingEmail(false)
    }
  }

  // Handle email blur event
  const handleEmailBlur = (): void => {
    const trimmedEmail = email.trim()
    if (trimmedEmail) {
      verifyEmailExists(trimmedEmail)
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    setError('')

    // Validate email before submission
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }

    if (!validateEmail(email.trim())) {
      setError('Please enter a valid email address')
      return
    }

    if (!isEmailVerified) {
      setError('Please enter a valid email address that exists in our system')
      return
    }
    setLoading(true)
    const payload = {
      email: email.trim()
    }

    try {
      const response = await axios.post(`${api}/api/authentication/forgotpassword`, payload);
      // Success handling
      if (response.status === 200 || response.status === 201) {
        toast.success(`${response.data.message}` || "OTP successfully sent to your email");
        // Reset form
        setEmail('')
        setIsEmailVerified(false)
        setIsEmailValid(false)
        router.push("/authentication/otpverification")
      }

    } catch (err: any) {
      console.error('Password reset error:', err)

      let errorMessage = 'Something went wrong. Please try again.'

      if (err.code === 'ECONNABORTED') {
        errorMessage = 'Request timeout. Please try again.'
      } else if (err.response) {
        // Server responded with error
        const status = err.response.status
        const data = err.response.data

        switch (status) {
          case 400:
            errorMessage = data?.message || 'Invalid email address'
            break
          case 404:
            errorMessage = 'No account found with this email address'
            break
          case 429:
            errorMessage = 'Too many requests. Please try again later.'
            break
          case 500:
            errorMessage = 'Server error. Please try again later.'
            break
          default:
            errorMessage = data?.message || `Error ${status}: Please try again.`
        }
      } else if (err.request) {
        // Network error
        errorMessage = 'Network error. Please check your connection.'
      }

      setError(errorMessage)

      await Swal.fire({
        title: "Error",
        text: errorMessage,
        icon: "error",
        confirmButtonText: "Try Again"
      });

    } finally {
      setLoading(false)
    }
  }

  return (
 <section className="min-h-screen w-full flex items-center justify-center bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] p-4">
  <Card className="overflow-hidden w-full max-w-lg lg:max-w-4xl p-0 h-auto shadow-xl rounded-2xl">
    <CardContent className="grid grid-cols-1 md:grid-cols-2 p-0">

      {/* LEFT SIDE — FORM */}
      <form onSubmit={handleSubmit} className="sm:p-6 md:py-10">

        {/* BACK BUTTON */}
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-blue-600 underline mb-4"
        >
          ← Back
        </button>

        {/* CENTER CONTENT */}
        <div className="flex flex-col items-center text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Reset Your Password 🔐
          </h1>

          <p className="text-sm md:text-base text-gray-600 mt-2">
            Don’t worry! It happens to the best of us.
            Enter your registered email, and we’ll send you an OTP
            to recover your account.
          </p>

          {/* <p className="text-xs md:text-sm text-gray-500 mt-2">
            Make sure you have access to your email before proceeding.
          </p> */}
        </div>

        <div className="flex flex-col gap-4">

          {/* Email Input */}
          <div className="grid gap-3 mt-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError('')
                  setIsEmailValid(false)
                  setIsEmailVerified(false)
                  setError('')
                }}
                onBlur={handleEmailBlur}
                className={cn(
                  "pr-10 text-sm sm:text-base",
                  emailError && "border-red-500",
                  isEmailVerified && "border-green-500"
                )}
                disabled={verifyingEmail || loading}
                autoComplete="email"
              />

              {/* Status Icons */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {verifyingEmail && (
                  <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
                )}
                {!verifyingEmail && isEmailVerified && (
                  <div className="w-4 h-4 bg-green-500 rounded-full" />
                )}
                {!verifyingEmail && emailError && email && (
                  <div className="w-4 h-4 bg-red-500 rounded-full" />
                )}
              </div>
            </div>

            {emailError && (
              <p className="text-xs text-red-600">{emailError}</p>
            )}

            {isEmailVerified && (
              <p className="text-xs text-green-600">Email verified successfully</p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full text-sm sm:text-base"
            disabled={loading || !isEmailVerified || verifyingEmail || !email.trim()}
          >
            {loading ? "Sending OTP..." : "Send OTP to Email"}
          </Button>

          {/* Bottom Links */}
          <div className="text-center text-xs sm:text-sm space-y-2 mt-3">
            <p>
              Remember your password?{" "}
              <Link href="/authentication/login" className="underline underline-offset-4">
                Back to Login
              </Link>
            </p>
            <p>
              Don’t have an account?{" "}
              <Link href="/authentication/signup" className="underline underline-offset-4">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </form>

      {/* RIGHT SIDE — IMAGE */}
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
</section>

)

}