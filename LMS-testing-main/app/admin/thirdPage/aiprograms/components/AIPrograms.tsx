"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

type Subtitle = { subtitle: string };
type Card = { title: string; subtitles: Subtitle[] };
type FormValues = { cards: Card[] };

interface AIProgramsFormProps {
  existingData?: Card & { _id?: string }; // optional existing card for edit
}

export default function AIProgramsForm({ existingData }: AIProgramsFormProps) {
  const isEdit = !!existingData?._id;

  const defaultValues: FormValues = existingData
    ? { cards: [existingData] } // wrap single card in array
    : { cards: [{ title: "", subtitles: [{ subtitle: "" }] }] };

  const { register, control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues,
  });

  const { fields: cardFields, append: appendCard, remove: removeCard } =
    useFieldArray({
      control,
      name: "cards",
    });

  const [loading, setLoading] = useState(false);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const router = useRouter();
  const [maintitle, setMaintitle] = useState('')
  const [buttontext, setButtontext] = useState('')
  const [buttonlink, setButtonlink] = useState('')
  const [titleData, setTitledata] = useState([])

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      if (isEdit && existingData?._id) {
        // PATCH single card
        await axios.patch(`${api}/api/thirdpage/aiprograms/${existingData._id}`, data.cards[0]);
      } else {
        // POST multiple cards
        await axios.post(`${api}/api/thirdpage/aiprograms`, data.cards);
      }
      toast.success("✅ Data Saved!");
      reset(data); // reset form to updated data
      router.push("/admin/thirdPage/aiprograms")
    } catch (err) {
      console.error(err);
      alert("❌ Error saving data");
    } finally {
      setLoading(false);
    }
  };

  const handleTitle = async () => {
    try {
      const payload = {
        title: maintitle,
        buttontext,
        buttonlink
      }
      await axios.post(`${api}/api/thirdpage/aiprogramstitle/`, payload);
      toast.success("title created successfulyy")
      loadTitle();
      router.back();
    } catch (error) {
    }
  }

  const loadTitle = async () => {
    try {
      const response = await axios.get(`${api}/api/thirdpage/aiprogramstitle/`);
      setTitledata(response.data?.programs)
    } catch (error) {
    }
  }

  useEffect(() => {
    loadTitle();
  }, [])

  return (
    <section className="p-3 space-y-3">

      {titleData.length <=0 ? (
        <Card>
          <form action="" className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <header>
              <Label className="pb-1">Main Title</Label>
               <Input type="text" placeholder="main title"  onChange={(e) => { setMaintitle(e.target.value) }} />
            </header>
           <header>
            <Label className="pb-1">Button Text</Label>
             <Input type="text" placeholder="button title"  onChange={(e) => { setButtontext(e.target.value) }} />
           </header>
            <header>
              <Label className="pb-1">Button Link</Label>
              <Input type="text"  placeholder="button link" onChange={(e) => { setButtonlink(e.target.value) }} />
            </header>
            <Button onClick={handleTitle} className="w-fit" type="button">Save Title</Button>
          </form>
        </Card>
      ) : (
        ''
      )}

       <form onSubmit={handleSubmit(onSubmit)} className="shadow-md rounded-xl space-y-6">
        <div className="space-y-6">
          {cardFields.map((card, index) => (
            <CardItem
              key={card.id}
              index={index}
              control={control}
              register={register}
              onRemove={() => removeCard(index)}
              isEdit={isEdit}
            />
          ))}

          {!isEdit && (
            <Button
              type="button"
              disabled={cardFields.length >= 3}
              onClick={() => appendCard({ title: "", subtitles: [{ subtitle: "" }] })}
            >
              + Add Card
            </Button>
          )}
        </div>

        <Button type="submit" disabled={loading} className="mb-5">
          {loading ? "Saving ..." : isEdit ? "✅Update Save" : "✅Create Save"}
        </Button>
      </form>
    </section>
  );
}

/* ---------- CardItem ---------- */
interface CardItemProps {
  index: number;
  control: any;
  register: any;
  onRemove: () => void;
  isEdit: boolean;
}

function CardItem({ index, control, register, onRemove, isEdit }: CardItemProps) {
  const { fields: subtitleFields, append: appendSubtitle, remove: removeSubtitle } =
    useFieldArray({
      control,
      name: `cards.${index}.subtitles`,
    });

  return (
    <div className="border p-4 rounded-lg space-y-6">
      <div>
        <Label className="pb-2 font-bold text-md">Card {index + 1} Title</Label>
        <Input
          {...register(`cards.${index}.title` as const)}
          placeholder="Card Title"
        />
      </div>

      <Label className="text-lg font-semibold">Subtitles</Label>
      <div className="space-y-2 grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
        {subtitleFields.map((sub, subIndex) => (
          <div key={sub.id} className="grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
            <Input
              {...register(`cards.${index}.subtitles.${subIndex}.subtitle` as const)}
              placeholder={`Subtitle ${subIndex + 1}`}
            />
            <Button type="button" variant="destructive" className="w-fit" onClick={() => removeSubtitle(subIndex)}>
              Remove
            </Button>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start justify-center gap-3 mb-3">
        <Button type="button" className="w-fit" onClick={() => appendSubtitle({ subtitle: "" })}>
          + Add Subtitle
        </Button>
        {!isEdit && (
          <Button type="button" variant="destructive" className="w-fit" onClick={onRemove}>
            Remove Card {index + 1}
          </Button>
        )}
      </div>
    </div>
  );
}
