'use client'
import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from '@/components/ui/card'
const SkeletonLoading = () => {
    return (
        <section className="px-4">
            {/* Breadcrumb Skeleton */}
            <Card className="mt-2">
                <CardHeader>
                    <div className="flex items-center space-x-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-36" />
                    </div>
                </CardHeader>
            </Card>

            {/* Form Card Skeleton */}
            <Card className="mt-4 p-4">
                <CardHeader>
                    <CardTitle className="font-bold text-2xl">
                        <Skeleton className="h-6 w-60" />
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="space-y-5">
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="space-y-2">
                                    <Skeleton className="h-4 w-32" /> {/* Label */}
                                    <Skeleton className="h-10 w-full" /> {/* Input/Select/Textarea */}
                                </div>
                            ))}
                        </section>

                        {/* File Upload Preview Skeleton (optional preview simulation) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-4 w-48" />
                                <div className="mt-2">
                                    <Skeleton className="h-[100px] w-[100px] rounded object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons Skeleton */}
                        <div className="flex gap-4 mt-4">
                            <Skeleton className="h-10 w-40" />
                            <Skeleton className="h-10 w-28" />
                            <Skeleton className="h-10 w-36" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}

export default SkeletonLoading