"use client"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import ActionsCell from "./actionCell"
import { Badge } from "@/components/ui/badge"

type FaqItem = {
  question: string
  answer: string
}

type FaqType = {
  _id: string
  courseTitle: string
  faqs: FaqItem[]
}

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void
}): ColumnDef<FaqType>[] => [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) =>
            table.toggleAllPageRowsSelected(!!value)
          }
          aria-label="Select all rows"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    },
    {
      accessorKey: "courseTitle",
      header: "Course Title",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("courseTitle")}</span>
      ),
    },
    {
      accessorKey: "slug",
      header: "Slug Title",
      cell: ({ row }) => (
        <span className="capitalize">{row.getValue("slug")}</span>
      ),
    },
    {
      accessorKey: "faqs",
      header: "FAQ Question Answer",
      cell: ({ row }) => {
        const faqs = row.getValue("faqs") as FaqItem[]
        return (
          <section className="space-y-2">
            {faqs?.length > 0 ? (
              <>
                {/* Show only first FAQ */}
                <section className="text-sm">
                  <p className="font-medium">Q1: {faqs[0].question}</p>
                  <header className="text-muted-foreground">
                    Ans:{" "}
                    {faqs[0].answer.split(" ").length > 6
                      ? faqs[0].answer.split(" ").slice(0, 10).join(" ") + "..."
                      : faqs[0].answer}
                  </header>
                  {faqs.length > 1 && (
                    <Badge variant="outline" className=" rounded-xs">
                      +{faqs.length - 1} more
                    </Badge>
                  )}
                </section>

                {/* Show count of remaining FAQs */}

              </>
            ) : (
              <h1 className="text-muted-foreground italic">No FAQs</h1>
            )}
          </section>
        )
      },
    },

    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const faq = row.original
        return <ActionsCell faq={faq} refreshData={refreshData} />
      },
    },
  ]
