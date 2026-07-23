'use client'
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    registrationFormSchema,
    RegistrationFormType,
} from "@/lib/validations/registrationFormSchema";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type Register = {
    title: string,
    description: string,
    buttontext: string
}

export default function RegistrationUI() {

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
    const { id } = useParams(); // grab dynamic id from URL
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<Register | null>(null)

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<RegistrationFormType>({
        resolver: zodResolver(registrationFormSchema),
    });


    // Fetch form details
    useEffect(() => {
        const fetchForm = async () => {
            try {
                const res = await axios.get(`${api}/api/firstpage/registerformui`);
                setData(res.data?.data[0])
            } catch (error) {
                console.error(error);
                toast.error("Failed to fetch form data");
            } finally {
                setLoading(false);
            }
        };

        fetchForm();
    }, []);

    const onSubmit = async (data: RegistrationFormType) => {
        try {
            const res = await axios.post(`${api}/api/firstpage/registerform`, data);
            toast.success(res.data.message || "Registration successful");
            reset();
            router.push("/");
        } catch (error) {
            console.error(error);
            toast.error("Failed to submit registration");
        }
    };

    return (
        <section className='p-3'>
            <Card className='max-w-[500px]'>
                <CardHeader className='text-center text-3xl font-black'>
                    {data?.title}
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4 w-full max-w-lg mx-auto"
                    >
                        {/* Name */}
                        <div>
                            <Label className='pb-2'>Name</Label>
                            <Input {...register("name")} className='pt-6 pb-6 border-1 border-gray-400' placeholder="Enter your name" />
                            {errors.name && (
                                <p className="text-red-500 text-sm">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <Label className='pb-2'>Email</Label>
                            <Input {...register("email")} className='pt-6 pb-6 border-1 border-gray-400' type="email" placeholder="Enter your email" />
                            {errors.email && (
                                <p className="text-red-500 text-sm">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Contact */}
                        <div>
                            <Label className='pb-2'>Contact</Label>
                            <Input {...register("contact")} className='pt-6 pb-6 border-1 border-gray-400' type='number' placeholder="10-digit contact number" />
                            {errors.contact && (
                                <p className="text-red-500 text-sm">{errors.contact.message}</p>
                            )}
                        </div>

                        {/* Branch (Select) */}
                        <div>
                            <Label className='pb-2'>Branch</Label>
                            <Select onValueChange={(value) => setValue("branch", value)}>
                                <SelectTrigger className='w-full pt-6 pb-6 border-1 border-gray-400'>
                                    <SelectValue placeholder="Select branch" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="MP Nagar">MP Nagar</SelectItem>
                                    <SelectItem value="Indrapuri">Indrapuri</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.branch && (
                                <p className="text-red-500 text-sm">{errors.branch.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <Button className='w-full p-6 bg-orange-500 hover:bg-orange-600 mb-4 text-xl'>
                            {isSubmitting ? "Submitting..." : "Register"}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className='flex items-center justify-center flex-col'>

                    <h2>
                        {data?.description}
                    </h2>
                </CardFooter>
            </Card>
        </section>
    )
}

