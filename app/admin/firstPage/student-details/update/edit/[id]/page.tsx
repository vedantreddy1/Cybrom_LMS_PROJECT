'use client'
import { useForm } from 'react-hook-form'
import { useEffect, useRef, useState } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import axios from "axios"
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Image from 'next/image'
import Link from 'next/link'
import SkeletonLoading from '../../../components/skeleton'

type FormData = {
  [key: string]: any
}

type FieldConfig = {
  key: keyof FormData
  label: string
  type: 'text' | 'file' | 'number' | 'textarea' | 'select'
  options?: string[]
  required?: boolean
}

const fieldConfigs: FieldConfig[] = [
  { key: 'studentname', label: 'Student Name', type: 'text', required: true },
  { key: 'collegename', label: 'College Name', type: 'text', required: true },
  { key: 'passoutyear', label: 'Passout Year', type: 'number', required: true },
  { key: 'coursefromcollege', label: 'Course From College', type: 'text', required: true },
  { key: 'coursefromcybrom', label: 'Course From Cybrom', type: 'text', required: true },
  { key: 'reviews', label: 'Reviews', type: 'textarea' },
  {
    key: 'ratings',
    label: 'Ratings',
    type: 'select',
    options: ['1', '2', '3', '4', '5'],
    required: true
  },
  { key: 'placedat', label: 'Placed at Company', type: 'text', required: true },
  { key: 'placedyear', label: 'Placed Year', type: 'number', required: true },
  { key: 'companylogo', label: 'Company Logo', type: 'file' },
  { key: 'studentimage', label: 'Student Image', type: 'file' },
  { key: 'designation', label: 'Designation', type: 'text' },
]

export default function EditStudentForm() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty }
  } = useForm<FormData>({
    mode: 'onBlur'
  })

  const [imagePreviews, setImagePreviews] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [originalData, setOriginalData] = useState<FormData>({})
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  // Enhanced data loading with better error handling
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        setLoading(true)
        const res = await axios.post(`${api}/api/studentplacementrecord/${id}`)
        const data = res.data.data

        if (data) {
          setOriginalData(data) // Store original data for comparison
          reset(data)

          fieldConfigs.forEach((field) => {
            if (field.type === 'file' && data[field.key]) {
              setImagePreviews((prev) => ({
                ...prev,
                [field.key]: data[field.key], // use Cloudinary URL directly
              }))
            }
          })
        }
      } catch (err) {
        console.error("Error loading student:", err)
        const errorMessage = axios.isAxiosError(err)
          ? err.response?.data?.message || 'Failed to load student data'
          : 'An unexpected error occurred'

        // Optionally redirect back if student not found
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          router.back();
        }
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchStudent()
    }
  }, [id, reset, router, api])

  // Enhanced form submission with better error handling and validation
  const onSubmit = async (data: FormData) => {
    try {
      // Check if form has changes
      const hasChanges = Object.keys(data).some(key => {
        if (data[key] instanceof File || data[key] instanceof FileList) {
          return true // Always consider file changes as updates
        }
        return data[key] !== originalData[key]
      })

      if (!hasChanges) {
        toast.info('No changes detected')
        return
      }

      const formData = new FormData()

      // Process form data with better type handling
      for (const [key, value] of Object.entries(data)) {
        if (value instanceof FileList) {
          if (value.length > 0) {
            formData.append(key, value[0])
          }
        } else if (value instanceof File) {
          formData.append(key, value)
        } else if (value !== undefined && value !== null && value !== '') {
          formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value))
        }
      }

      // Add ID to form data for server reference
      formData.append('id', id)

      const res = await axios.patch(`${api}/api/studentplacementrecord/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 second timeout for file uploads
      })

      if (res.status === 200) {
        toast.success('Student information updated successfully!')
        // Update original data to reflect changes
        setOriginalData(data)
        router.back();
      }
    } catch (err) {
      console.error('Update error:', err)

      let errorMessage = 'Failed to update student information'

      if (axios.isAxiosError(err)) {
        if (err.response?.status === 413) {
          errorMessage = 'File size too large. Please choose smaller images.'
        } else if (err.response?.data?.message) {
          errorMessage = err.response.data.message
        } else if (err.code === 'ECONNABORTED') {
          errorMessage = 'Request timeout. Please check your connection and try again.'
        }
      }

      toast.error(errorMessage)
    }
  }

  // Enhanced file handling with validation
  const handleFileChange = (fieldKey: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB')
      event.target.value = '' // Clear the input
      return
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file')
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreviews((prev) => ({
        ...prev,
        [fieldKey]: reader.result as string,
      }))
    }
    reader.readAsDataURL(file)
    setValue(fieldKey, file)
  }

  // Loading state
  if (loading) {
    return (
      <SkeletonLoading />
    )
  }

  return (
    <section className="px-4">
      <Card className='mt-2'>
        <CardHeader>
          <Button className='w-fit'>
            <Link href='/admin/firstPage/student-details/create'>Add student details</Link>
          </Button>
        </CardHeader>
      </Card>

      <Card className="mt-4 p-4">
        <CardHeader>
          <CardTitle className='font-bold text-2xl'>Edit Student Information</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fieldConfigs.map((field) => (
                <div key={field.key}>
                  <Label htmlFor={String(field.key)} className='mb-2'>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>

                  {field.type === 'text' || field.type === 'number' ? (
                    <>
                      <Input
                        id={String(field.key)}
                        type={field.type}
                        {...register(String(field.key), {
                          required: field.required ? `${field.label} is required` : false,
                          ...(field.type === 'number' && {
                            valueAsNumber: true,
                            min: { value: 1900, message: 'Please enter a valid year' }
                          })
                        })}
                        className={errors[field.key] ? 'border-red-500' : ''}
                      />
                      {errors[field.key] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.key]?.message as string}
                        </p>
                      )}
                    </>
                  ) : field.type === 'textarea' ? (
                    <>
                      <Textarea
                        id={String(field.key)}
                        {...register(String(field.key), {
                          required: field.required ? `${field.label} is required` : false
                        })}
                        className={errors[field.key] ? 'border-red-500' : ''}
                      />
                      {errors[field.key] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.key]?.message as string}
                        </p>
                      )}
                    </>
                  ) : field.type === 'select' ? (
                    <>
                      <Select
                        onValueChange={(val) => setValue(String(field.key), val)}
                        defaultValue={watch(String(field.key))}
                      >
                        <SelectTrigger className={`w-full ${errors[field.key] ? 'border-red-500' : ''}`}>
                          <SelectValue placeholder={`Select ${field.label}`} />
                        </SelectTrigger>
                        <SelectContent>
                          {field.options?.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors[field.key] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.key]?.message as string}
                        </p>
                      )}
                    </>
                  ) : field.type === 'file' ? (
                    <>
                      <Input
                        id={String(field.key)}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(String(field.key), e)}
                        className={errors[field.key] ? 'border-red-500' : ''}
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Max file size: 5MB. Supported formats: JPG, PNG, GIF
                      </p>
                      {errors[field.key] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.key]?.message as string}
                        </p>
                      )}

                      {/* Image Preview */}
                      {imagePreviews[field.key] && (
                        <div className="mt-2 relative w-28 h-auto">
                          <Image
                            src={imagePreviews[field.key]}
                            alt={`${field.label} preview`}
                            height={80}
                            width={80}
                            className="object-cover rounded border"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setImagePreviews((prev) => {
                                const newPreviews = { ...prev }
                                delete newPreviews[field.key]
                                return newPreviews
                              })
                              setValue(String(field.key), undefined)
                              // Clear input
                              const input = document.getElementById(String(field.key)) as HTMLInputElement
                              if (input) input.value = ''
                            }}
                            className="absolute -top-2 -right-2 bg-red-500 text-white 
                 rounded-full w-6 h-6 flex items-center 
                 justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      )}

                    </>
                  ) : null}
                </div>
              ))}
            </section>

            <div className="flex gap-4">
              <Button
                type="submit"
                className="w-fit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : 'Update Information'}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/student-details')}
                disabled={isSubmitting}
              >
                Cancel
              </Button>

              {isDirty && (
                <Button
                  type="button"
                  variant='destructive'
                  onClick={() => {
                    reset(originalData)
                    setImagePreviews({})
                    // Reset image previews from original data
                    fieldConfigs.forEach((field) => {
                      if (field.type === 'file' && originalData[field.key]) {
                        setImagePreviews((prev) => ({
                          ...prev,
                          [field.key]: `/images/${originalData[field.key]}`,
                        }))
                      }
                    })
                  }}
                  disabled={isSubmitting}
                >
                  Reset Changes
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}