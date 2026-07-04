import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'
import AdmissionProcessUIPage from '../../../components/AdmissionProcessUI'

const ViewPage = () => {
  return (
    <section className='p-3'>
      <header >
        <Card className="w-full rounded-md mb-3">
          <CardHeader className=' flex items-center justify-between'>
            <section>
              <Button>
                <Link href='/admin/secondPage/admissionprocess'>See Admission process Table</Link>
              </Button>
            </section>
          </CardHeader>
        </Card>
      </header>
      <AdmissionProcessUIPage/>
    </section>
  )
}

export default ViewPage