import React from 'react'
import AdmissionProcessForm from '../components/AdmissionProcessForm'
import { Card, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const AdmissionProcess = () => {
  return (
    <div>
      <header className='p-3'>
        <Card className="w-full rounded-md">
          <CardHeader className=' flex items-center justify-between'>
            <section>
              <Button>
                <Link href='/admin/secondPage/admissionprocess'>See Admission process Table</Link>
              </Button>
            </section>
          </CardHeader>
        </Card>
      </header>
      <AdmissionProcessForm />
    </div>
  )
}

export default AdmissionProcess