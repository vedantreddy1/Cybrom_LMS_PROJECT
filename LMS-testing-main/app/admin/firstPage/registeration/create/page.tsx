import React from 'react'
import RegisterFormComponent from '../components/RegisterForm'
import { Card, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const RegistrationPage = () => {
  return (
    <section className='p-3'>
      <header >
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button>
              <Link href='/admin/firstpage/registeration'>RegistrationUI Table</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>
      <RegisterFormComponent />
    </section>
  )
}

export default RegistrationPage