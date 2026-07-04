'use client'

import { set, useForm } from 'react-hook-form'
import { useEffect, useRef } from 'react'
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
import { Checkbox } from '@/components/ui/checkbox'
import { useState } from 'react'
import Papa from 'papaparse'
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx'
import { toast } from "sonner"
import DownloadCSVButton from '../components/csvfilecreator/page'

import axios from "axios"
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type FormData = {
    [key: string]: any
}

type FieldConfig = {
    key: keyof FormData
    label: string
    type: 'text' | 'file' | 'number' | 'textarea' | 'select'
    options?: string[] // for select only
}

const fieldConfigs: FieldConfig[] = [
    { key: 'studentname', label: 'Student Name', type: 'text' },
    { key: 'collegename', label: 'College Name', type: 'text' },
    { key: 'passoutyear', label: 'Passout Year', type: 'number' },
    { key: 'coursefromcollege', label: 'Course From College', type: 'text' },
    { key: 'coursefromcybrom', label: 'Course From Cybrom', type: 'text' },
    { key: 'reviews', label: 'Reviews', type: 'textarea' },
    {
        key: 'ratings',
        label: 'Ratings',
        type: 'select',
        options: ['1', '2', '3', '4', '5'],
    },
    { key: 'placedat', label: 'Placed at Company', type: 'text' },
    { key: 'placedyear', label: 'Placed Year', type: 'number' },
    { key: 'studentimage', label: 'Student Image', type: 'file' },
    { key: 'companylogo', label: 'Company Logo', type: 'file' },
    { key: 'designation', label: 'Designation', type: 'text' },
]

export default function DynamicStudentForm() {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        reset,
        watch
    } = useForm<FormData>()
    const [imagePreviews, setImagePreviews] = useState<Record<string, string>>({});


    const inputRef = useRef<HTMLInputElement>(null);

    const [fieldGroups, setFieldGroups] = useState<
        { [key: string]: boolean }[]
    >([
        Object.fromEntries(fieldConfigs.map((f) => [f.key, true]))
    ])
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [filedata, setFileData] = useState<unknown[]>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [loading, setLoading] = useState(false);

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
    const router = useRouter();
    // handle form submission
    const onSubmit = async (data: FormData) => {
        const groupedData: FormData[] = [];
        for (let i = 0; i < fieldGroups.length; i++) {
            const group: { [key: string]: any } = {};
            for (const field of fieldConfigs) {
                const fieldKey = `${field.key}_${i}`;

                if (data.hasOwnProperty(fieldKey)) {
                    const value = data[fieldKey];

                    // Handle file inputs: store only file name
                    if (field.type === "file" && value && value.length > 0) {
                        const file = value[0];
                        group[field.key] = file; // ✅ Keep full file object
                    }
                    else {
                        group[field.key] = value;
                    }
                }
            }
            groupedData.push(group);
        }
        const formDataToSend = new FormData();
        groupedData.forEach((student, i) => {
            Object.entries(student).forEach(([key, value]) => {
                formDataToSend.append(`${key}_${i}`, value);
            });

        });
        try {
            setLoading(true)
            const response = await axios.post(`${api}/api/studentplacementrecord`, formDataToSend);
       
            toast(response.data.message || "Student placement record created successfully")
            router.back();
        } catch (error) {

        }
        setLoading(false)
        
    };

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (!name) return;

            const match = name.match(/^(studentimage|companylogo)_(\d+)$/);
            if (!match) return;

            const [_, key, index] = match;
            const file: FileList = value[name];

            if (file && file.length > 0) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreviews((prev) => ({
                        ...prev,
                        [name]: reader.result as string,
                    }));
                };
                reader.readAsDataURL(file[0]);
            }
        });

        return () => subscription.unsubscribe();
    }, [watch]);


    // Handle duplicate field group
    const handleDuplicate = () => {
        const newGroup = Object.fromEntries(fieldConfigs.map((f) => [f.key, true]))
        setFieldGroups((prev) => [...prev, newGroup])
    }

    // Handle remove field group
    const handleRemove = (index: number) => {
        setFieldGroups((prev) => prev.filter((_, i) => i !== index))
    }

    // Handle file upload and parsing
    const mapDataToForm = (parsedData: any[]) => {
        const transformedForm: any = {};
        const transformedGroups: any[] = [];

        parsedData.forEach((item, index) => {
            const group: any = {};
            fieldConfigs.forEach(({ key }) => {
                const val = item[key] ?? '';
                transformedForm[`${key}_${index}`] = val;
                group[key] = !!val; // checkbox state
            });

            transformedGroups.push(group);
        });
        setFieldGroups(transformedGroups);
        reset(transformedForm);
        setFileData(parsedData);
        setOpen(true);
    };

    // Handle file upload (CSV or Excel)
    const handleFileUpload = (event: any) => {
        const file = event.target.files[0];
        const fileType = file.name.split(".").pop();
        if (!file) return;
        setSelectedFile(file);
        const reader = new FileReader();
        if (fileType === "csv") {
            Papa.parse(file, {
                header: true,
                skipEmptyLines: true,
                complete: (result: any) => {
                    if (result?.data) {
                        mapDataToForm(result.data);
                    }
                },

            });

        } else if (fileType === "xlsx" || fileType === "xls") {
            const reader = new FileReader();
            reader.onload = (e) => {
                const binaryStr = e.target?.result;
                if (!binaryStr) {
                    console.error("No data found in file.");
                    return;
                }
                const workbook = XLSX.read(e?.target?.result, { type: "binary" });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const sheetData = XLSX.utils.sheet_to_json(sheet);
                if (sheetData) {
                    mapDataToForm(sheetData);
                }
                setOpen(true);
            };
            reader.readAsBinaryString(file);
        } else {
            Swal.fire("Unsupported file type. Please upload a CSV or Excel file.");
        }
    };

    // Handle file removal
    const handleRemoveFile = () => {
        setSelectedFile(null);
        if (inputRef.current) {
            mapDataToForm([])
            reset({});
            setOpen(false);
            inputRef.current.value = "";
        }
    };

    return (
        <section className="px-2">
            <Card className="mt-0">
                <CardHeader className="flex items-center justify-between">
                    <section>
                        <Label className="font-bold mb-1 block">
                            Import xlsx or csv file
                        </Label>
                        <header className="flex items-center space-x-2">
                            <Input type="file" ref={inputRef} onChange={handleFileUpload} />
                            {selectedFile && (
                                <Button variant="destructive" onClick={handleRemoveFile}>
                                    Remove
                                </Button>
                            )}
                        </header>
                    </section>
                    <section className='flex items-center justify-center gap-2'>
                        <DownloadCSVButton />
                        <Button>
                            <Link href='/student-details'>See all student</Link>
                        </Button>
                    </section>
                </CardHeader>
            </Card>

            <Card className="mt-2 p-4">
                <CardHeader>
                    <CardTitle className='text-2xl'>Student Review Form</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                        {fieldGroups.map((group, groupIndex) => (
                            <Card
                                key={groupIndex}
                                className="border p-5 rounded-lg relative shadow-md"
                            >
                                <h2 className='font-bold'>{`Student ${groupIndex + 1}`} Information</h2>
                                {fieldGroups.length > 1 && (
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        className="top-3 w-fit right-4 absolute"
                                        onClick={() => handleRemove(groupIndex)}
                                        type="button"
                                    >
                                        Remove Information
                                    </Button>
                                )}

                                <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-0">
                                    {fieldConfigs.map((field) => (
                                        <section key={field.key}>
                                            <section className="flex items-center space-x-2 mb-1">
                                                <Checkbox
                                                    checked={group[field.key]}
                                                    onCheckedChange={() => {
                                                        const updated = [...fieldGroups]
                                                        updated[groupIndex][field.key] = !updated[groupIndex][field.key]
                                                        setFieldGroups(updated)
                                                    }}
                                                />
                                                <Label htmlFor={`${field.key}-${groupIndex}`}>
                                                    {field.label}
                                                </Label>
                                            </section>

                                            {field.type === 'text' || field.type === 'number' ? (
                                                <Input
                                                    id={`${field.key}-${groupIndex}`}
                                                    type={field.type}
                                                    required
                                                    disabled={!group[field.key]}
                                                    {...register(`${field.key}_${groupIndex}`)}
                                                />
                                            ) : field.type === 'file' ? (
                                                <>
                                                    <Input
                                                        id={`${field.key}-${groupIndex}`}
                                                        type="file"
                                                        accept="image/*"
                                                        disabled={!group[field.key]}
                                                        {...register(`${field.key}_${groupIndex}`)}
                                                    />
                                                    {imagePreviews[`${field.key}_${groupIndex}`] && (
                                                        <img
                                                            src={imagePreviews[`${field.key}_${groupIndex}`]}
                                                            alt={`${field.label} Preview`}
                                                            className="mt-2 w-auto h-24 object-cover rounded border"
                                                        />
                                                    )}
                                                </>
                                            ) :

                                                field.type === 'textarea' ? (
                                                    <Textarea
                                                        id={`${field.key}-${groupIndex}`}
                                                        disabled={!group[field.key]}
                                                        {...register(`${field.key}_${groupIndex}`)}
                                                    />
                                                ) : field.type === 'select' ? (
                                                    <Select
                                                        disabled={!group[field.key]}
                                                        onValueChange={(val) => setValue(`${field.key}_${groupIndex}`, val)}
                                                    >
                                                        <SelectTrigger className="w-full">
                                                            <SelectValue placeholder={`Select ${field.label}`} />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {field.options?.map((opt) => (
                                                                <SelectItem key={opt} value={opt}>
                                                                    {opt}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                ) : null}
                                        </section>
                                    ))}
                                </section>
                            </Card>
                        ))}
                        <Button onClick={handleDuplicate} className="w-fit mb-6">
                           + Add Student Information
                        </Button>

                       <div className='flex items-center justify-end'>
                         {fieldGroups.length > 0 && (
                            <Button type="submit" className="w-fit">
                               {loading?'Submitting':'✅ Submit Information'}
                            </Button>
                        )}
                       </div>
                    </form>


                </CardContent>
            </Card>
        </section>
    )
}
