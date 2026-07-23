//lib/schema/types

export interface SchemaContext{
    matched?:any,
    faqData?:any,
    pathName?:any
}



export type SchemaResult = Record<string,any> | null