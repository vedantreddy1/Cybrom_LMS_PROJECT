"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MoveLeft } from "lucide-react"
import axios from "axios"
import { useEffect, useState } from "react"

type studentData = {
    studentimage: string
    studentname: string
    coursefromcybrom: string
    collegename: string
    coursefromcollege: string
    passoutyear: number
    placedat: string
    placedyear: number
    designation: string
    reviews: string
    ratings: number
    companylogo: string
}

export default function StudentPlacementView() {
    const params = useParams();
    const id = params.id as string
    const [studentdata, setStudentData] = useState<studentData>({
        studentname: "",
        collegename: "",
        passoutyear: 0,
        coursefromcollege: "",
        coursefromcybrom: "",
        reviews: "",
        ratings: 0,
        placedat: "",
        placedyear: 0,
        studentimage: "",
        companylogo: "",
        designation: "",
    });
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        try {
            const res = await axios.post(`${api}/api/studentplacementrecord/${id}`)
            const data = res.data.data
            setStudentData(data || {})
     
        } catch (error) {

        }
    }

    useEffect(() => {
        loadData();
    }, [])

    return (
        <section className="max-w-full mx-auto py-10 px-4">
            <Card className='mb-2'>
                <CardHeader className="flex items-center justify-start">
                    <Button className='w-fit'>
                        <Link href='/admin/firstPage/student-details' className="flex items-center justify-center gap-1"><MoveLeft /> Back</Link>
                    </Button>
                    <Button className='w-fit'>
                        <Link href='/admin/firstPage/student-details/create'>Add student details</Link>
                    </Button>
                </CardHeader>
            </Card>
            <Card className="shadow-md">
                <CardHeader className="flex flex-col items-center gap-2">
                    <section className="w-32 h-32 relative">
                        <Image
                            src={
                                studentdata.studentimage?.startsWith("http")
                                    ? studentdata.studentimage
                                    : `/images/${studentdata.studentimage}`
                            }
                            alt="Student Image"
                            height={200}
                            width={200}
                            className="rounded-full object-cover"
                        />
                    </section>

                    <CardTitle className="text-xl">{studentdata.studentname}</CardTitle>
                    <Badge variant="outline" className="p-1 pl-2 pr-2">{studentdata.coursefromcybrom}</Badge>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-col items-center justify-center gap-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-sm text-muted-foreground">
                            <div>
                                <strong className="">College Name:</strong> {studentdata.collegename}
                            </div>
                            <div>
                                <strong className="">Course (College):</strong> {studentdata.coursefromcollege}
                            </div>
                            <div>
                                <strong className="">Passout Year:</strong> {studentdata.passoutyear}
                            </div>
                            <div>
                                <strong className="">Placed At:</strong> {studentdata.placedat}
                            </div>
                            <div>
                                <strong className="">Placement Year:</strong> {studentdata.placedyear}
                            </div>
                            <div>
                                <strong className="">Designation:</strong> {studentdata.designation}
                            </div>
                            <div>
                                <strong className="">Review:</strong> {studentdata.reviews}
                            </div>
                            <div>
                                <strong className="">Rating:</strong> {studentdata.ratings}/5
                            </div>
                            <div className="flex items-center gap-2 mt-2 col-span-full justify-center">
                                <strong className="">Placed at:</strong>
                                <Image
                                    src={studentdata.companylogo?.startsWith("http")
                                        ? studentdata.companylogo
                                        : `/images/${studentdata.companylogo}`}
                                    alt="Company Logo"
                                    width={60}
                                    height={60}
                                    className="rounded border"
                                />
                            </div>
                        </div>
                    </div>
                </CardContent>

            </Card>
        </section>
    )
}
