import { SignUpForm } from '@/components/sign-up'
import React from 'react'

const SignUp = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 md:p-5 bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
          <div className="w-full max-w-sm md:max-w-3xl">
            <SignUpForm />
          </div>
        </div>
  )
}

export default SignUp